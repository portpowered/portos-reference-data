# getRelayTunnel

GET `/relay-tunnel`

Tunnel to the media relay over a WebSocket

Upgrades an authenticated GET to a WebSocket that carries the caller's TURN-over-TCP stream to the Port OS media relay. Use it on networks that pass only HTTPS through a TLS-intercepting proxy, such as an agent sandbox. Send the TURN stream as binary messages and read the relay's replies from binary messages; message boundaries carry no meaning, and a text message ends the tunnel. The relay still authenticates every allocation with credentials from `GET /relay-credentials`. The tunnel reaches only the deployment's relay, and it closes when either side ends.

## Authorization

```yaml
path: /relay-tunnel
runtimePath: /relay-tunnel
method: GET
operationId: getRelayTunnel
security:
  - oauth2: []
  - bearerAuth: []
delegated: false
resourcePermissionRequired: false
```

## Complete operation contract

```yaml
path: /relay-tunnel
get:
  operationId: getRelayTunnel
  tags:
    - Media
  summary: Tunnel to the media relay over a WebSocket
  description: >-
    Upgrades an authenticated GET to a WebSocket that carries the caller's TURN-over-TCP stream to
    the Port OS media relay. Use it on networks that pass only HTTPS through a TLS-intercepting
    proxy, such as an agent sandbox. Send the TURN stream as binary messages and read the relay's
    replies from binary messages; message boundaries carry no meaning, and a text message ends the
    tunnel. The relay still authenticates every allocation with credentials from `GET
    /relay-credentials`. The tunnel reaches only the deployment's relay, and it closes when either
    side ends.
  responses:
    '101':
      description: Connection upgraded; the WebSocket now carries the TURN stream
    '400':
      description: The request is not a WebSocket upgrade
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            message: the relay tunnel needs a WebSocket upgrade
            code: BAD_REQUEST
            family: BAD_REQUEST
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
    '503':
      description: This deployment runs no media relay, or the relay could not be reached
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            message: the media relay could not be reached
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

Follow only the linked components needed for this operation. [Schema directory](/docs/for-ai/schemas.md). [Auth guide](/docs/for-ai/guides/authentication-and-dcr.md).
