# upsertOAuthClientSecret

POST `/{namespace}/{principalType}/{principalId}/oauth-clients/{clientId}/secrets`

Generate OAuth Client Secret

Creates an additional secret and returns its plaintext once. Existing secrets remain active until explicitly revoked.

## Authorization

```yaml
path: /{namespace}/{principalType}/{principalId}/oauth-clients/{clientId}/secrets
runtimePath: /{namespace}/{principalType}/{principalId}/oauth-clients/{clientId}/secrets
method: POST
operationId: upsertOAuthClientSecret
security:
  - oauth2: []
  - bearerAuth: []
delegated: false
resourcePermissionRequired: true
```

## Complete operation contract

```yaml
path: /{namespace}/{principalType}/{principalId}/oauth-clients/{clientId}/secrets
parameters:
  - name: namespace
    in: path
    required: true
    description: Resource namespace. Port OS resource identifiers use port1.
    schema:
      type: string
      pattern: ^port1$
post:
  operationId: upsertOAuthClientSecret
  tags:
    - Clients
  summary: Generate OAuth Client Secret
  description: >-
    Creates an additional secret and returns its plaintext once. Existing secrets remain active
    until explicitly revoked.
  parameters:
    - name: principalType
      in: path
      required: true
      schema:
        type: string
      description: The type of principal that owns the OAuth client
    - name: principalId
      in: path
      required: true
      schema:
        type: string
      description: The ID of the principal that owns the OAuth client
    - name: clientId
      in: path
      required: true
      schema:
        type: string
      description: The ID of the OAuth client
    - $ref: /docs/references/parameters/IdempotencyKey.json
  responses:
    '200':
      description: Generate OAuth Client Secret response.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/GenerateOAuthClientSecretResponse.json
          example:
            id: 22222222-2222-4222-8222-222222222222
            clientId: port1/principals/example/oauth-clients/11111111-1111-4111-8111-111111111111
            etag: '"1"'
            maskedPreview: '***example'
            createdAt: '2026-10-27T12:00:00Z'
            clientSecret: example-only-generated-client-secret
      headers:
        ETag:
          $ref: /docs/references/headers/ETag.json
    '400':
      description: Invalid request path.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: BAD_REQUEST
            code: BAD_REQUEST
            message: Check the request fields and use the required request headers.
    '401':
      description: Authentication required.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: UNAUTHORIZED
            code: UNAUTHORIZED
            message: Sign in before managing OAuth clients.
    '403':
      description: The caller cannot read or manage the selected OAuth client.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: FORBIDDEN
            code: FORBIDDEN
            message: You do not have permission to manage this OAuth client.
    '404':
      description: OAuth client or secret not found.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: NOT_FOUND
            code: NOT_FOUND
            message: The OAuth client or secret does not exist; refresh the list.
    '409':
      description: The key is in flight.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: CONFLICT
            code: IDEMPOTENCY_KEY_IN_FLIGHT
            message: This request is in progress; retry the same key and payload.
    '422':
      description: The key was reused with a different payload.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: UNPROCESSABLE_ENTITY
            code: IDEMPOTENCY_KEY_REUSED
            message: This key has a different payload; use the original payload or a new key.
    '500':
      description: Internal server error.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: INTERNAL_SERVER_ERROR
            code: INTERNAL
            message: The request could not be completed; retry with the same request key.
  x-portos-delegated: false
  x-portos-resource-permission: true
  security:
    - oauth2: []
    - bearerAuth: []
  requestBody:
    required: true
    content:
      application/json:
        schema:
          $ref: /docs/references/schemas/CreateOAuthClientSecretRequest.json
        example: {}
```

## Linked components

- [ETag.json](/docs/references/headers/ETag.json)
- [IdempotencyKey.json](/docs/references/parameters/IdempotencyKey.json)
- [CreateOAuthClientSecretRequest.json](/docs/references/schemas/CreateOAuthClientSecretRequest.json)
- [Error.json](/docs/references/schemas/Error.json)
- [GenerateOAuthClientSecretResponse.json](/docs/references/schemas/GenerateOAuthClientSecretResponse.json)

Follow only the linked components needed for this operation. [Schema directory](/docs/for-ai/schemas.md). [Auth guide](/docs/for-ai/guides/authentication-and-dcr.md).
