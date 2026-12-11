# upsertPluginAuthCodeExchange

POST `/plugin-auth-code-exchanges`

Create Plugin Auth Code Exchanges Request

Creates an immutable provider authorization request with a server-assigned ID. Idempotency-Key is required and exact responses are retained for 24 hours. A request whose provider outcome is uncertain is never redispatched because its lease expired; start a new authorization when recovery cannot prove an outcome.

## Authorization

```yaml
path: /plugin-auth-code-exchanges
runtimePath: /plugin-auth-code-exchanges
method: POST
operationId: upsertPluginAuthCodeExchange
security:
  - oauth2:
      - endpoint:write
  - bearerAuth: []
delegated: true
resourcePermissionRequired: true
```

## Complete operation contract

```yaml
path: /plugin-auth-code-exchanges
post:
  operationId: upsertPluginAuthCodeExchange
  tags:
    - Plugins
  description: >-
    Creates an immutable provider authorization request with a server-assigned ID. Idempotency-Key
    is required and exact responses are retained for 24 hours. A request whose provider outcome is
    uncertain is never redispatched because its lease expired; start a new authorization when
    recovery cannot prove an outcome.
  requestBody:
    required: true
    content:
      application/json:
        schema:
          $ref: /docs/references/schemas/PluginAuthCodeExchangeRequest.json
        example:
          pluginId: port1/systems/zero/plugins/b220efd5-d59e-44cb-8ecd-57a98d4df48b
          principalId: ~self
          pluginAuthenticationData: {}
  responses:
    '200':
      description: Provider operation completed; the stored request resource is returned.
      headers:
        ETag:
          $ref: /docs/references/headers/ETag.json
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/PluginOAuthCompletionResponse.json
          example:
            id: >-
              port1/principals/example/plugin-auth-code-exchanges/44444444-4444-4444-8444-444444444444
            etag: '"3"'
            status: SUCCEEDED
            authLinkId: port1/principals/example/auth-links/55555555-5555-4555-8555-555555555555
    '400':
      description: Invalid request or unsupported provider operation.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: BAD_REQUEST
            code: BAD_REQUEST
            message: Check the request fields and provider selection before retrying.
    '401':
      description: Authentication required.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: UNAUTHORIZED
            code: UNAUTHORIZED
            message: Sign in before connecting this provider.
    '403':
      description: Current provider or credential permission denied.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: FORBIDDEN
            code: FORBIDDEN
            message: You do not have permission to connect this provider.
    '404':
      description: The selected connection or credentials no longer exist.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: NOT_FOUND
            code: NOT_FOUND
            message: The selected connection is unavailable; start connecting again.
    '409':
      description: An attempt is in flight or its provider outcome is uncertain.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: CONFLICT
            code: IDEMPOTENCY_KEY_IN_FLIGHT
            message: Retry the same request key to read its result, or start a new authorization.
    '412':
      description: The selected connection changed during authorization.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: PRECONDITION_FAILED
            code: PRECONDITION_FAILED
            message: The selected connection changed; start connecting again.
    '415':
      description: JSON content type is required.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: UNSUPPORTED_MEDIA_TYPE
            code: UNSUPPORTED_MEDIA_TYPE
            message: Use application/json for authorization requests.
    '422':
      description: Idempotency-Key was reused with a different request.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: UNPROCESSABLE_ENTITY
            code: IDEMPOTENCY_KEY_REUSED
            message: Use the original payload with this key, or choose a new key for a new attempt.
    '500':
      description: Provider or storage outcome could not be confirmed.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: INTERNAL_SERVER_ERROR
            code: INTERNAL
            message: Provider authorization is uncertain; retry the same request key.
    '503':
      description: Protected authorization storage is unavailable.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: SERVICE_UNAVAILABLE
            code: SERVICE_UNAVAILABLE
            message: Authorization is unavailable; retry with the same request key.
  x-portos-delegated: true
  x-portos-resource-permission: true
  security:
    - oauth2:
        - endpoint:write
    - bearerAuth: []
  summary: Create Plugin Auth Code Exchanges Request
  parameters:
    - $ref: /docs/references/parameters/IdempotencyKey.json
```

## Linked components

- [ETag.json](/docs/references/headers/ETag.json)
- [IdempotencyKey.json](/docs/references/parameters/IdempotencyKey.json)
- [Error.json](/docs/references/schemas/Error.json)
- [PluginAuthCodeExchangeRequest.json](/docs/references/schemas/PluginAuthCodeExchangeRequest.json)
- [PluginOAuthCompletionResponse.json](/docs/references/schemas/PluginOAuthCompletionResponse.json)

Follow only the linked components needed for this operation. [Schema directory](/docs/for-ai/schemas.md). [Auth guide](/docs/for-ai/guides/authentication-and-dcr.md).
