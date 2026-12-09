import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { createHash, timingSafeEqual } from 'node:crypto'

const host = process.env.HOST || '127.0.0.1'
const port = Number(process.env.PORT || 8787)
const token = process.env.SYNC_TOKEN?.trim()
const dataDir = process.env.DATA_DIR || path.resolve(import.meta.dirname, 'data')
const maxBodyBytes = Number(process.env.MAX_BODY_BYTES || 1048576)
const maxBackups = Number(process.env.MAX_BACKUPS || 20)

if (!token || /^(change-me(?:-to-a-strong-random-token)?|changeme)$/i.test(token)) {
  console.error('Set SYNC_TOKEN to a non-empty token other than the example placeholder.')
  process.exit(1)
}

if (!Number.isSafeInteger(maxBodyBytes) || maxBodyBytes < 1 ||
    !Number.isSafeInteger(maxBackups) || maxBackups < 0) {
  console.error('MAX_BODY_BYTES must be a positive integer and MAX_BACKUPS a non-negative integer.')
  process.exit(1)
}

const statePath = path.join(dataDir, 'state.json')
const backupsDir = path.join(dataDir, 'backups')
fs.mkdirSync(backupsDir, { recursive: true })

const hash = (value) => createHash('sha256').update(value).digest()
const tokenHash = hash(token)

function authorized(req) {
  const provided = req.headers['x-sync-token'] ?? /^Bearer\s+(.+)$/i.exec(req.headers.authorization || '')?.[1]
  return typeof provided === 'string' && timingSafeEqual(hash(provided), tokenHash)
}

function send(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' })
  res.end(JSON.stringify(body))
}

function readState() {
  try {
    return JSON.parse(fs.readFileSync(statePath, 'utf8'))
  } catch (error) {
    if (error.code === 'ENOENT') return null
    throw error
  }
}

function saveBackup(state) {
  if (maxBackups === 0) return

  const archivePath = path.join(backupsDir, `state-rev-${state.revision}-${Date.now()}.json`)
  fs.writeFileSync(archivePath, JSON.stringify(state))
  const backups = fs.readdirSync(backupsDir)
    .map((name) => /^state-rev-(\d+)-(\d+)\.json$/.exec(name))
    .filter(Boolean)
    .sort((a, b) => Number(b[1]) - Number(a[1]) || Number(b[2]) - Number(a[2]))
  for (const [name] of backups.slice(maxBackups)) {
    fs.unlinkSync(path.join(backupsDir, name))
  }
}

const isPlainObject = (value) => value !== null && typeof value === 'object' &&
  Object.getPrototypeOf(value) === Object.prototype

function rejectOversizedBody(req, res) {
  res.setHeader('Connection', 'close')
  send(res, 413, { ok: false, error: 'Payload too large' })
  req.resume()
}

async function handlePut(req, res) {
  if (Number(req.headers['content-length']) > maxBodyBytes) {
    return rejectOversizedBody(req, res)
  }

  const chunks = []
  let bytes = 0
  for await (const chunk of req.iterator({ destroyOnReturn: false })) {
    bytes += chunk.length
    if (bytes > maxBodyBytes) return rejectOversizedBody(req, res)
    chunks.push(chunk)
  }

  let body
  try {
    body = JSON.parse(Buffer.concat(chunks).toString('utf8'))
  } catch {
    return send(res, 400, { ok: false, error: 'Invalid JSON' })
  }
  if (!isPlainObject(body) || !isPlainObject(body.data)) {
    return send(res, 400, { ok: false, error: 'data must be a plain object' })
  }

  // Keep the revision check and write together within one event-loop turn.
  const current = readState()
  const revision = current?.revision ?? 0
  if (revision > 0 && body.force !== true &&
      typeof body.baseRevision === 'number' && body.baseRevision !== revision) {
    return send(res, 409, {
      ok: false,
      conflict: true,
      revision,
      updatedAt: current.updatedAt,
      data: current.data,
    })
  }

  const updatedAt = Number.isFinite(body.updatedAt) && body.updatedAt > 0 ? body.updatedAt : Date.now()
  const next = { version: 1, revision: revision + 1, updatedAt, data: body.data }
  if (current) saveBackup(current)
  fs.writeFileSync(`${statePath}.tmp`, JSON.stringify(next))
  fs.renameSync(`${statePath}.tmp`, statePath)
  send(res, 200, { ok: true, revision: next.revision, updatedAt })
}

const server = http.createServer(async (req, res) => {
  res.setHeader('Cache-Control', 'no-store')
  res.setHeader('Access-Control-Allow-Origin', '*')
  try {
    if (req.method === 'OPTIONS') {
      res.writeHead(204, {
        'Access-Control-Allow-Methods': 'GET, PUT, OPTIONS',
        'Access-Control-Allow-Headers': 'X-Sync-Token, Authorization, Content-Type',
      })
      return res.end()
    }

    const pathname = new URL(req.url, 'http://localhost').pathname
    if (pathname === '/api/sync/health' && req.method === 'GET') {
      const state = readState()
      return send(res, 200, {
        ok: true,
        hasData: Boolean(state),
        revision: state?.revision ?? 0,
        updatedAt: state?.updatedAt ?? null,
      })
    }
    if (pathname !== '/api/sync') return send(res, 404, { ok: false, error: 'Not found' })
    if (!authorized(req)) return send(res, 401, { ok: false, error: 'Unauthorized' })

    if (req.method === 'GET') {
      const state = readState()
      return send(res, 200, {
        ok: true,
        exists: Boolean(state),
        revision: state?.revision ?? 0,
        updatedAt: state?.updatedAt ?? null,
        data: state?.data ?? null,
      })
    }
    if (req.method === 'PUT') return await handlePut(req, res)
    res.setHeader('Allow', 'GET, PUT, OPTIONS')
    send(res, 405, { ok: false, error: 'Method not allowed' })
  } catch (error) {
    if (req.aborted) return
    console.error('Sync request failed:', error.message)
    if (!res.headersSent) send(res, 500, { ok: false, error: 'Sync service error' })
  }
})

server.listen(port, host, () => {
  console.log(`Sync service listening on ${host}:${server.address().port}`)
})

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.once(signal, () => server.close())
}
