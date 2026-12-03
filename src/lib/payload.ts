import { getPayload, type Payload } from 'payload'
import config from '../../payload.config'

// Payload's Local API talks directly to the DB — no HTTP round trip — which is
// why we call it from Server Components instead of fetching your own REST/GraphQL routes.
// We cache the instance on globalThis so hot-reloads in dev don't spin up a new
// connection pool on every request.

declare global {
  // eslint-disable-next-line no-var
  var __payload: Promise<Payload> | undefined
}

export function getPayloadClient(): Promise<Payload> {
  if (!global.__payload) {
    global.__payload = getPayload({ config })
  }
  return global.__payload
}
