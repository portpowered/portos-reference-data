# upsertToken

POST `/tokens`

Upsert Token

Creates a revocable credential, or replaces the complete writable label of an existing token. Replacement accepts only id and label; credential identity, purpose, scope and expiry are immutable. Raw tokens appear only in create and its authorized replay. Responses are retained privately for 24 hours.

## Authorization

```yaml
path: /tokens
runtimePath: /tokens
method: POST
operationId: upsertToken
security:
  - oauth2: []
  - bearerAuth: []
delegated: false
resourcePermissionRequired: true
```

## Complete operation contract

```yaml
path: /tokens
post:
  operationId: upsertToken
  tags:
    - Tokens
  description: >-
    Creates a revocable credential, or replaces the complete writable label of an existing token.
    Replacement accepts only id and label; credential identity, purpose, scope and expiry are
    immutable. Raw tokens appear only in create and its authorized replay. Responses are retained
    privately for 24 hours.
  requestBody:
    required: true
    content:
      application/json:
        schema:
          $ref: /docs/references/schemas/CreateTokenRequest.json
        examples:
          create:
            value:
              purpose: WEBSITE_LOGIN
              label: Plugin reviewer
              expires_in: 86400
          replaceLabel:
            summary: Only the label is writable on an existing token; include the observed If-Match
            value:
              id: port1/principals/account-example/tokens/2bd72e5c-2608-4e37-b269-92b0a535916c
              label: Kitchen reviewer
          clearLabel:
            summary: Omit the label to clear it
            value:
              id: port1/principals/account-example/tokens/2bd72e5c-2608-4e37-b269-92b0a535916c
  responses:
    '200':
      description: >-
        Stored resource returned; authorized retries replay the same committed response for 24
        hours.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/CreateTokenResponse.json
          examples:
            created:
              summary: Illustrative credential returned only on create and authorized replay
              value:
                id: port1/principals/account-example/tokens/2bd72e5c-2608-4e37-b269-92b0a535916c
                etag: '"1"'
                expires_at: '2026-10-28T12:00:00Z'
                subject: port1/principals/account-example
                created_at: '2026-10-27T12:00:00Z'
                client_id: port1/systems/zero/oauth-clients/website-access-key
                label: Plugin reviewer
                purpose: WEBSITE_LOGIN
                token: example-bearer-credential
            replaced:
              summary: Replacement returns metadata without the bearer
              value:
                id: port1/principals/account-example/tokens/2bd72e5c-2608-4e37-b269-92b0a535916c
                etag: '"2"'
                expires_at: '2026-10-28T12:00:00Z'
                subject: port1/principals/account-example
                created_at: '2026-10-27T12:00:00Z'
                client_id: port1/systems/zero/oauth-clients/website-access-key
                label: Kitchen reviewer
                purpose: WEBSITE_LOGIN
      headers:
        ETag:
          description: Strong entity tag matching the response body.
          schema:
            type: string
    '400':
      description: Invalid request or missing Idempotency-Key.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: REQUEST_INVALID
            code: IDEMPOTENCY_KEY_REQUIRED
            message: An Idempotency-Key is required; resend this intent with a unique key.
    '401':
      description: Authentication required.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: UNAUTHORIZED
            code: UNAUTHORIZED
            message: Authentication is required; sign in and retry.
    '403':
      description: Caller lacks resource permission.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: FORBIDDEN
            code: FORBIDDEN
            message: The caller cannot access this resource; use an authorized account.
    '404':
      description: The addressed resource does not exist.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: NOT_FOUND
            code: NOT_FOUND
            message: The addressed resource does not exist; verify its identifier.
    '409':
      description: The idempotency request is in flight.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: CONFLICT
            code: IDEMPOTENCY_KEY_IN_FLIGHT
            message: This request is still in progress; wait and retry with the same key and body.
    '412':
      description: The resource version changed.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: PRECONDITION_FAILED
            code: PRECONDITION_FAILED
            message: >-
              The resource version changed; read the current resource before replacing or deleting
              it.
    '422':
      description: The same key was used for a different request.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: UNPROCESSABLE_ENTITY
            code: IDEMPOTENCY_KEY_REUSED
            message: This key belongs to a different request; use a new key for a different intent.
    '428':
      description: If-Match is required for replacement or delete.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: PRECONDITION_REQUIRED
            code: PRECONDITION_REQUIRED
            message: If-Match is required; read the resource and send its observed strong etag.
    '500':
      description: The operation could not be committed.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: INTERNAL_SERVER_ERROR
            code: INTERNAL
            message: The operation could not be committed; retry the same request with its original key.
  x-portos-delegated: false
  x-portos-resource-permission: true
  security:
    - oauth2: []
    - bearerAuth: []
  summary: Upsert Token
  parameters:
    - $ref: /docs/references/parameters/IdempotencyKey.json
    - $ref: /docs/references/parameters/ConditionalIfMatch.json
```

## Linked components

- [ConditionalIfMatch.json](/docs/references/parameters/ConditionalIfMatch.json)
- [IdempotencyKey.json](/docs/references/parameters/IdempotencyKey.json)
- [CreateTokenRequest.json](/docs/references/schemas/CreateTokenRequest.json)
- [CreateTokenResponse.json](/docs/references/schemas/CreateTokenResponse.json)
- [Error.json](/docs/references/schemas/Error.json)

Follow only the linked components needed for this operation. [Schema directory](/docs/for-ai/schemas.md). [Auth guide](/docs/for-ai/guides/authentication-and-dcr.md).
