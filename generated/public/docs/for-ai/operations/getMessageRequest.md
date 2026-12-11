# getMessageRequest

GET `/message-requests/{id}`

Get a durable message request

Returns the authenticated creator's durable message request and its current outcomes. Expired unfinished deliveries become TIMED_OUT without redispatch. To observe progress without polling, send the `ETag` of the last representation in `If-None-Match` together with a `Prefer` header of `wait=<seconds>` (at most 30). The server answers at once when the request already differs, otherwise it holds the request until the next change and returns 304 Not Modified when the wait elapses, or when the request is already final and cannot change. The client's cancellation ends the wait.


## Authorization

```yaml
path: /message-requests/{id}
runtimePath: /message-requests/{id}
method: GET
operationId: getMessageRequest
security:
  - oauth2:
      - message:send
  - bearerAuth: []
delegated: true
resourcePermissionRequired: true
```

## Complete operation contract

```yaml
path: /message-requests/{id}
get:
  x-portos-delegated: true
  x-portos-resource-permission: true
  security:
    - oauth2:
        - message:send
    - bearerAuth: []
  operationId: getMessageRequest
  summary: Get a durable message request
  tags:
    - Messages
  description: >
    Returns the authenticated creator's durable message request and its current outcomes. Expired
    unfinished deliveries become TIMED_OUT without redispatch. To observe progress without polling,
    send the `ETag` of the last representation in `If-None-Match` together with a `Prefer` header of
    `wait=<seconds>` (at most 30). The server answers at once when the request already differs,
    otherwise it holds the request until the next change and returns 304 Not Modified when the wait
    elapses, or when the request is already final and cannot change. The client's cancellation ends
    the wait.
  parameters:
    - name: id
      in: path
      required: true
      description: Server assigned durable request identifier returned by creation.
      schema:
        type: string
    - $ref: /docs/references/parameters/IfNoneMatch.json
    - $ref: /docs/references/parameters/PreferWait.json
  responses:
    '200':
      description: Durable message request.
      headers:
        ETag:
          $ref: /docs/references/headers/ETag.json
        Preference-Applied:
          $ref: /docs/references/headers/PreferenceApplied.json
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/MessageRequest.json
          example:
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
    '304':
      description: The request still matches `If-None-Match` after the wait, or it is final and cannot change.
      headers:
        ETag:
          $ref: /docs/references/headers/ETag.json
        Preference-Applied:
          $ref: /docs/references/headers/PreferenceApplied.json
    '400':
      description: Malformed `If-None-Match` or `Prefer` wait value.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: BAD_REQUEST
            code: BAD_REQUEST
            message: Prefer wait must be a whole number of seconds, for example wait=30.
    '404':
      description: Request not found.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: NOT_FOUND
            code: NOT_FOUND
            message: >-
              This message request was not found for the authenticated creator. Check the request
              identifier.
```

## Linked components

- [ETag.json](/docs/references/headers/ETag.json)
- [PreferenceApplied.json](/docs/references/headers/PreferenceApplied.json)
- [IfNoneMatch.json](/docs/references/parameters/IfNoneMatch.json)
- [PreferWait.json](/docs/references/parameters/PreferWait.json)
- [Error.json](/docs/references/schemas/Error.json)
- [MessageRequest.json](/docs/references/schemas/MessageRequest.json)

Follow only the linked components needed for this operation. [Schema directory](/docs/for-ai/schemas.md). [Auth guide](/docs/for-ai/guides/authentication-and-dcr.md).
