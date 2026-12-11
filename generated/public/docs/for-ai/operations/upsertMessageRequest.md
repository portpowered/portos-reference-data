# upsertMessageRequest

POST `/message-requests`

Send a message to an endpoint or group

Sends a message to an endpoint or group.

Idempotency keys are scoped to the authenticated principal and retained for 24 hours.
A retry attaches to the same request and never resends an attempted command.
A created request returns HTTP 200 regardless of delivery outcome.

Dispatching a message has a few different fire modes:
1. FIRE_FORGET returns after storage.
2. SYNC waits to completion.
3. AUTO follows each selected plugin declaration.

The default deadline is 30 seconds and the recipient cap is 100.
An error that says TIMED_OUT means the external outcome is unknown.

## Authorization

```yaml
path: /message-requests
runtimePath: /message-requests
method: POST
operationId: upsertMessageRequest
security:
  - oauth2:
      - message:send
  - bearerAuth: []
delegated: true
resourcePermissionRequired: true
```

## Complete operation contract

```yaml
path: /message-requests
post:
  x-portos-delegated: true
  x-portos-resource-permission: true
  security:
    - oauth2:
        - message:send
    - bearerAuth: []
  operationId: upsertMessageRequest
  summary: Send a message to an endpoint or group
  tags:
    - Messages
  description: |-
    Sends a message to an endpoint or group.

    Idempotency keys are scoped to the authenticated principal and retained for 24 hours.
    A retry attaches to the same request and never resends an attempted command.
    A created request returns HTTP 200 regardless of delivery outcome.

    Dispatching a message has a few different fire modes:
    1. FIRE_FORGET returns after storage.
    2. SYNC waits to completion.
    3. AUTO follows each selected plugin declaration.

    The default deadline is 30 seconds and the recipient cap is 100.
    An error that says TIMED_OUT means the external outcome is unknown.
  parameters:
    - $ref: /docs/references/parameters/IdempotencyKey.json
  requestBody:
    required: true
    content:
      application/json:
        schema:
          $ref: /docs/references/schemas/CreateMessageRequest.json
        examples:
          endpoint:
            summary: Turn on one endpoint and await its delivery receipt
            value:
              target:
                type: ENDPOINT
                id: port1/systems/home/endpoints/hall-light
              message:
                header:
                  namespace: port1/systems/zero/capability-interfaces/power
                  name: turn-on
                  version: '1.0'
                body: {}
              responseType: SYNC
          group:
            summary: Resume playback through the selected speaker group route
            value:
              target:
                type: GROUP
                id: port1/systems/home/endpoint-groups/living-room
                routeId: port1/systems/home/endpoint-group-routes/living-room-speakers
              message:
                header:
                  namespace: port1/systems/zero/capability-interfaces/media-player
                  name: play
                  version: '1.0'
                body: {}
              responseType: AUTO
          query:
            summary: Turn off explicitly discovered physical light endpoints
            value:
              target:
                query:
                  or:
                    - match:
                        key: id
                        value: port1/systems/home/endpoints/hall-light
                    - match:
                        key: id
                        value: port1/systems/home/endpoints/desk-light
              message:
                header:
                  namespace: port1/systems/zero/capability-interfaces/power
                  name: turn-off
                  version: '1.0'
                body: {}
              responseType: SYNC
          plugin:
            summary: Refresh an auth link through its associated plugin
            value:
              target:
                type: PLUGIN
                id: port1/systems/home/plugins/music
              message:
                header:
                  namespace: port1/systems/zero/capability-interfaces/system-commands
                  name: auth-link-refresh
                  version: '1.0'
                body:
                  authLinkId: port1/systems/home/auth-links/music-account
                  etag: '"7"'
              responseType: SYNC
          system:
            summary: Disconnect an auth link at its current version
            value:
              target:
                type: SYSTEM
                id: port1/systems/zero
              message:
                header:
                  namespace: port1/systems/zero/capability-interfaces/system-commands
                  name: auth-link-disconnect
                  version: '1.0'
                body:
                  authLinkId: port1/systems/home/auth-links/music-account
                  etag: '"7"'
              responseType: SYNC
  responses:
    '200':
      description: Durable request created, including its current delivery outcomes.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/MessageRequest.json
          examples:
            queued:
              summary: Stored fire-and-forget request with no final outcomes yet
              value:
                id: 1c656914-aeae-4e09-981b-3bc0caf273d7
                status: QUEUED
                results: []
                errors: []
                deadline: '2026-10-27T19:00:30Z'
                syncDeadlineSeconds: 30
            inProgress:
              summary: One delivery completed while another remains pending
              value:
                id: 1c656914-aeae-4e09-981b-3bc0caf273d7
                status: IN_PROGRESS
                results:
                  - targetId: port1/systems/home/endpoints/hall-light
                    routeId: port1/systems/home/routes/hall-hue
                errors: []
                deadline: '2026-10-27T19:00:30Z'
                syncDeadlineSeconds: 30
            succeeded:
              summary: A completed delivery acknowledgment without an invented response message
              value:
                id: 1c656914-aeae-4e09-981b-3bc0caf273d7
                status: SUCCEEDED
                results:
                  - targetId: port1/systems/home/endpoints/hall-light
                    routeId: port1/systems/home/routes/hall-hue
                errors: []
                deadline: '2026-10-27T19:00:30Z'
                syncDeadlineSeconds: 30
            partial:
              summary: One delivery succeeded and another has an unknown external outcome
              value:
                id: 1c656914-aeae-4e09-981b-3bc0caf273d7
                status: PARTIALLY_SUCCEEDED
                results:
                  - targetId: port1/systems/home/endpoints/hall-light
                    routeId: port1/systems/home/routes/hall-hue
                errors:
                  - targetId: port1/systems/home/endpoints/desk-light
                    routeId: port1/systems/home/routes/desk-hue
                    code: TIMED_OUT
                deadline: '2026-10-27T19:00:30Z'
                syncDeadlineSeconds: 30
            failed:
              summary: Request was created but its selected route cannot accept this message
              value:
                id: 1c656914-aeae-4e09-981b-3bc0caf273d7
                status: FAILED
                results: []
                errors:
                  - targetId: port1/systems/home/endpoints/hall-light
                    routeId: port1/systems/home/routes/hall-hue
                    code: NOT_ACCEPTED
                deadline: '2026-10-27T19:00:30Z'
                syncDeadlineSeconds: 30
    '400':
      description: Bad request.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: BAD_REQUEST
            code: BAD_REQUEST
            message: >-
              The target query selected no authorized recipients. Select at least one recipient and
              try again.
    '403':
      description: Forbidden.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: FORBIDDEN
            code: FORBIDDEN
            message: You cannot send messages to this endpoint. Select an authorized endpoint.
    '422':
      description: Idempotency key reused with a different payload.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: UNPROCESSABLE_ENTITY
            code: IDEMPOTENCY_KEY_REUSED
            message: >-
              This idempotency key belongs to a different message request. Use a new key for a new
              action.
```

## Linked components

- [IdempotencyKey.json](/docs/references/parameters/IdempotencyKey.json)
- [CreateMessageRequest.json](/docs/references/schemas/CreateMessageRequest.json)
- [Error.json](/docs/references/schemas/Error.json)
- [MessageRequest.json](/docs/references/schemas/MessageRequest.json)

Follow only the linked components needed for this operation. [Schema directory](/docs/for-ai/schemas.md). [Auth guide](/docs/for-ai/guides/authentication-and-dcr.md).
