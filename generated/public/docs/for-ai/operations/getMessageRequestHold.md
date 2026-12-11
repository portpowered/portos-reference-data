# getMessageRequestHold

GET `/message-requests/{id}/hold`

Hold the shared session a message request attached

Keeps the shared RTC session subscriber that this message request attached (an rtc-session initiate-session-with-offer with sessionMode SHARED) alive while the call stays open. Open it after the answer arrives and keep it open while attached. The response arrives only when the subscriber's attachment ends, with the reason; it can take up to the session's 3600 second lifetime. A hold that drops without disconnect-session leaves the subscriber 30 seconds to open a new hold before it is detached. Only the request's creator may hold it.


## Authorization

```yaml
path: /message-requests/{id}/hold
runtimePath: /message-requests/{id}/hold
method: GET
operationId: getMessageRequestHold
security:
  - oauth2:
      - message:send
  - bearerAuth: []
delegated: true
resourcePermissionRequired: true
```

## Complete operation contract

```yaml
path: /message-requests/{id}/hold
get:
  x-portos-delegated: true
  x-portos-resource-permission: true
  security:
    - oauth2:
        - message:send
    - bearerAuth: []
  operationId: getMessageRequestHold
  summary: Hold the shared session a message request attached
  tags:
    - Messages
  description: >
    Keeps the shared RTC session subscriber that this message request attached (an rtc-session
    initiate-session-with-offer with sessionMode SHARED) alive while the call stays open. Open it
    after the answer arrives and keep it open while attached. The response arrives only when the
    subscriber's attachment ends, with the reason; it can take up to the session's 3600 second
    lifetime. A hold that drops without disconnect-session leaves the subscriber 30 seconds to open
    a new hold before it is detached. Only the request's creator may hold it.
  parameters:
    - name: id
      in: path
      required: true
      description: Identifier of the message request that attached the subscriber.
      schema:
        type: string
  responses:
    '200':
      description: The subscriber's attachment ended.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/MessageRequestHoldEnd.json
          example:
            reason: DETACHED
    '404':
      description: The request was not found for the caller, or it holds no live shared session subscriber.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: NOT_FOUND
            code: NOT_FOUND
            message: >-
              This message request holds no live shared session. Attach again with
              initiate-session-with-offer.
```

## Linked components

- [Error.json](/docs/references/schemas/Error.json)
- [MessageRequestHoldEnd.json](/docs/references/schemas/MessageRequestHoldEnd.json)

Follow only the linked components needed for this operation. [Schema directory](/docs/for-ai/schemas.md). [Auth guide](/docs/for-ai/guides/authentication-and-dcr.md).
