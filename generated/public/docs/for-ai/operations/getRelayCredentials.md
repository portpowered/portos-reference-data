# getRelayCredentials

GET `/relay-credentials`

Get media relay credentials

Issues short-lived TURN credentials for the Port OS media relay to the authenticated principal. Use them as ICE servers when a WebRTC peer, such as `port message record`, cannot reach a camera or robot directly. The relay accepts TCP only, relays to public IPv4 peers only, and limits concurrent allocations per principal. Each call mints new credentials and stores nothing, so the response is never cached. Credentials stop working at `expiresAt`.

## Authorization

```yaml
path: /relay-credentials
runtimePath: /relay-credentials
method: GET
operationId: getRelayCredentials
security:
  - oauth2: []
  - bearerAuth: []
delegated: false
resourcePermissionRequired: false
```

## Complete operation contract

```yaml
path: /relay-credentials
get:
  operationId: getRelayCredentials
  tags:
    - Media
  summary: Get media relay credentials
  description: >-
    Issues short-lived TURN credentials for the Port OS media relay to the authenticated principal.
    Use them as ICE servers when a WebRTC peer, such as `port message record`, cannot reach a camera
    or robot directly. The relay accepts TCP only, relays to public IPv4 peers only, and limits
    concurrent allocations per principal. Each call mints new credentials and stores nothing, so the
    response is never cached. Credentials stop working at `expiresAt`.
  responses:
    '200':
      description: Relay credentials issued
      headers:
        Cache-Control:
          description: Always `no-store`; the response carries a credential.
          schema:
            type: string
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/RelayCredentials.json
          example:
            iceServers:
              - urls:
                  - turn:relay.example.com:443?transport=tcp
                username: 1794358800:port1/principals/account-example
                credential: 3nHq0yS1bq0sD0Yp6m7z0P8x2rA=
            expiresAt: '2026-11-11T12:00:00Z'
    '401':
      description: Unauthorized
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            message: Unauthorized
            code: UNAUTHORIZED
            family: AUTHENTICATION
    '500':
      description: Internal server error
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            message: Internal server error
            code: INTERNAL
            family: INTERNAL_SERVER_ERROR
    '503':
      description: This deployment runs no media relay
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            message: the media relay is not configured
            code: SERVICE_UNAVAILABLE
            family: SERVICE_UNAVAILABLE
  x-portos-delegated: false
  x-portos-resource-permission: false
  security:
    - oauth2: []
    - bearerAuth: []
```

## Linked components

- [Error.json](/docs/references/schemas/Error.json)
- [RelayCredentials.json](/docs/references/schemas/RelayCredentials.json)

Follow only the linked components needed for this operation. [Schema directory](/docs/for-ai/schemas.md). [Auth guide](/docs/for-ai/guides/authentication-and-dcr.md).
