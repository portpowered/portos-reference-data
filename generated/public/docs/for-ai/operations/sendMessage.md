# sendMessage

POST `/messages`

Push a message from a connected device

A paired device pushes a message to Port OS: its state report, a capability registration or the reply to a request such as get-surface. Authenticate with the Port OS access token the device holds; the token's auth link claim names the installation, so the request carries no link id. A paired device that signed in for this API with a delegated (resource-bound) token needs the `message:send` scope. The message is validated and handed to the plugin of that link. Refused with 403 when the token has no auth link claim, with 404 when the target route does not belong to the link, and with 400 when the payload is invalid or a `correlationToken` was issued for another link.
The receipt id is a deterministic hash of the auth link and the `Idempotency-Key`, and the host stores nothing for it, so a retry with the same key on the same link returns the same receipt. The plugin is responsible for recognising a retry and repeating nothing. Refused with 409 `AUTH_LINK_NOT_READY` when the link's credential is not one the link's plugin can use, for example a link of a plugin that serves no device messages with a non-OAuth credential.

## Authorization

```yaml
path: /messages
runtimePath: /messages
method: POST
operationId: sendMessage
security:
  - oauth2:
      - message:send
  - bearerAuth: []
delegated: true
resourcePermissionRequired: false
```

## Complete operation contract

```yaml
path: /messages
post:
  operationId: sendMessage
  tags:
    - Messages
  summary: Push a message from a connected device
  security:
    - oauth2:
        - message:send
    - bearerAuth: []
  description: >-
    A paired device pushes a message to Port OS: its state report, a capability registration or the
    reply to a request such as get-surface. Authenticate with the Port OS access token the device
    holds; the token's auth link claim names the installation, so the request carries no link id. A
    paired device that signed in for this API with a delegated (resource-bound) token needs the
    `message:send` scope. The message is validated and handed to the plugin of that link. Refused
    with 403 when the token has no auth link claim, with 404 when the target route does not belong
    to the link, and with 400 when the payload is invalid or a `correlationToken` was issued for
    another link.

    The receipt id is a deterministic hash of the auth link and the `Idempotency-Key`, and the host
    stores nothing for it, so a retry with the same key on the same link returns the same receipt.
    The plugin is responsible for recognising a retry and repeating nothing. Refused with 409
    `AUTH_LINK_NOT_READY` when the link's credential is not one the link's plugin can use, for
    example a link of a plugin that serves no device messages with a non-OAuth credential.
  parameters:
    - $ref: /docs/references/parameters/IdempotencyKey.json
  requestBody:
    required: true
    content:
      application/json:
        schema:
          $ref: /docs/references/schemas/PushMessageRequest.json
        example:
          header:
            namespace: port1/systems/zero/plugins/android-tv
            name: report-state
            version: '1.0'
          target:
            type: ROUTE
            value: tv-living-room
          payload:
            sampledAtMs: 1762625000000
            reports:
              playbackState: PAUSED
  responses:
    '202':
      description: Message accepted.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/PushMessageReceipt.json
          example:
            receiptId: 6f1c3b0e5a524b1f9a0e2f7c6d8e9a10
    '400':
      description: >-
        Invalid message, missing Idempotency-Key, or a correlation token that does not belong to the
        link.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            message: Invalid message.
            code: BAD_REQUEST
            family: BAD_REQUEST
    '401':
      description: Missing or invalid access token.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            message: Unauthorized.
            code: UNAUTHORIZED
            family: AUTHENTICATION
    '403':
      description: The token has no auth link claim.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            message: Forbidden.
            code: FORBIDDEN
            family: PERMISSION
    '404':
      description: The auth link is not active, or the target route does not belong to it.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            message: Not found.
            code: NOT_FOUND
            family: ENDPOINT_NOT_FOUND
    '409':
      description: >-
        The auth link is not ready to receive device messages (`AUTH_LINK_NOT_READY`), for example
        its provider credential is not an OAuth token secret.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            message: The auth link is not ready.
            code: AUTH_LINK_NOT_READY
            family: CONFLICT
    '413':
      description: Message exceeds the size limit.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            message: Message exceeds the size limit.
            code: FILE_TOO_LARGE
            family: PAYLOAD_TOO_LARGE
    '415':
      description: Content type must be application/json.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            message: Unsupported media type.
            code: UNSUPPORTED_MEDIA_TYPE
            family: UNSUPPORTED_MEDIA_TYPE
  x-portos-delegated: true
  x-portos-resource-permission: false
```

## Linked components

- [IdempotencyKey.json](/docs/references/parameters/IdempotencyKey.json)
- [Error.json](/docs/references/schemas/Error.json)
- [PushMessageReceipt.json](/docs/references/schemas/PushMessageReceipt.json)
- [PushMessageRequest.json](/docs/references/schemas/PushMessageRequest.json)

Follow only the linked components needed for this operation. [Schema directory](/docs/for-ai/schemas.md). [Auth guide](/docs/for-ai/guides/authentication-and-dcr.md).
