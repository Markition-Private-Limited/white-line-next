import { execFile } from 'child_process'
import { headers } from 'next/headers'

if (!process.env.FLEET_API_BASE_URL) {
  throw new Error('FLEET_API_BASE_URL is not set. Add it to .env.local (e.g. FLEET_API_BASE_URL=http://34.166.167.2)')
}
export const FLEET_API_BASE = process.env.FLEET_API_BASE_URL
const REQUEST_TIMEOUT_MS = 10000

// Node.js fetch/http can get EACCES on this Windows host for port 80.
// curl.exe is not subject to the same firewall rule, so keep it as a fallback.
type FleetHttpResult<T = unknown> = { status: number; data: T }
type FleetRequestOptions = { headers?: Record<string, string> }

function parseCurlJson<T>(stdout: string): FleetHttpResult<T> {
  const lines = stdout.trim().split('\n')
  const status = parseInt(lines[lines.length - 1], 10)
  const body = lines.slice(0, -1).join('\n')
  try {
    return { status: isNaN(status) ? 500 : status, data: JSON.parse(body) as T }
  } catch {
    return { status: isNaN(status) ? 500 : status, data: {} as T }
  }
}

async function fetchRequest<T>(method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE', path: string, body?: unknown, options: FleetRequestOptions = {}): Promise<FleetHttpResult<T>> {
  const res = await fetch(`${FLEET_API_BASE}${path}`, {
    method,
    headers: { 'Content-Type': 'application/json', ...options.headers },
    body: typeof body === 'undefined' ? undefined : JSON.stringify(body),
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  })
  return { status: res.status, data: await res.json() as T }
}

function curlRequest<T>(method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE', path: string, body?: unknown, options: FleetRequestOptions = {}): Promise<FleetHttpResult<T>> {
  return new Promise((resolve, reject) => {
    const url = `${FLEET_API_BASE}${path}`
    const args = [
      '-s', '--max-time', '10',
      '-w', '\n%{http_code}',
      '-X', method,
      '-H', 'Content-Type: application/json',
    ]

    Object.entries(options.headers ?? {}).forEach(([key, value]) => {
      args.push('-H', `${key}: ${value}`)
    })
    if (typeof body !== 'undefined') args.push('-d', JSON.stringify(body))
    args.push(url)

    execFile('curl', args, { timeout: 12000, encoding: 'utf8' }, (error, stdout) => {
      if (error) { reject(error); return }
      resolve(parseCurlJson<T>(stdout))
    })
  })
}

// Forwards the browser's currently selected site language (sent as Accept-Language
// on requests to our own /api/* routes, see lib/apiLanguageHeader.ts) on to the
// fleet backend, so its responses can be localized.
async function withAcceptLanguage(options: FleetRequestOptions): Promise<FleetRequestOptions> {
  if (options.headers?.['Accept-Language']) return options
  try {
    const acceptLanguage = (await headers()).get('accept-language')
    if (!acceptLanguage) return options
    return { ...options, headers: { 'Accept-Language': acceptLanguage, ...options.headers } }
  } catch {
    return options
  }
}

async function fleetRequest<T>(method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE', path: string, body?: unknown, options: FleetRequestOptions = {}): Promise<FleetHttpResult<T>> {
  const resolvedOptions = await withAcceptLanguage(options)
  try {
    return await fetchRequest<T>(method, path, body, resolvedOptions)
  } catch (error) {
    console.warn(`[fleetHttp] fetch failed for ${method} ${path}; retrying with curl`, error)
    return curlRequest<T>(method, path, body, resolvedOptions)
  }
}

export function fleetGet<T>(path: string, options?: FleetRequestOptions): Promise<FleetHttpResult<T>> {
  return fleetRequest<T>('GET', path, undefined, options)
}

export function fleetPost(path: string, body: unknown, options?: FleetRequestOptions): Promise<FleetHttpResult> {
  return fleetRequest('POST', path, body, options)
}

export function fleetPut(path: string, body: unknown, options?: FleetRequestOptions): Promise<FleetHttpResult> {
  return fleetRequest('PUT', path, body, options)
}

export function fleetDelete(path: string, body?: unknown, options?: FleetRequestOptions): Promise<FleetHttpResult> {
  return fleetRequest('DELETE', path, body, options)
}
