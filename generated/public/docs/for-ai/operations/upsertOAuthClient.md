# upsertOAuthClient

POST `/oauth-clients`

Upsert OAuth Client

Creates a server-identified OAuth client or fully replaces the client named by id. If-Match is required for replacement. Omitted writable metadata is cleared or defaulted; omitted clientSecret preserves the existing value. Idempotent responses are retained for 24 hours.

## Authorization

```yaml
path: /oauth-clients
runtimePath: /oauth-clients
method: POST
operationId: upsertOAuthClient
security:
  - oauth2: []
  - bearerAuth: []
delegated: false
resourcePermissionRequired: true
```

## Complete operation contract

```yaml
path: /oauth-clients
post:
  operationId: upsertOAuthClient
  tags:
    - Clients
  description: >-
    Creates a server-identified OAuth client or fully replaces the client named by id. If-Match is
    required for replacement. Omitted writable metadata is cleared or defaulted; omitted
    clientSecret preserves the existing value. Idempotent responses are retained for 24 hours.
  requestBody:
    required: true
    content:
      application/json:
        schema:
          $ref: /docs/references/schemas/UpsertOAuthClientRequest.json
        example:
          clientName: Example dashboard
          redirectUris:
            - https://app.example.com/oauth/callback
          grantTypes:
            - authorization_code
            - refresh_token
          responseTypes:
            - code
          tokenEndpointAuthMethod: client_secret_post
          requiresPkce: true
  responses:
    '200':
      description: >-
        Stored OAuth client with its current strong etag. Plaintext is present only on creation or
        explicit secret replacement, including exact request replay.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/UpsertOAuthClientResponse.json
          example:
            id: port1/principals/example/oauth-clients/11111111-1111-4111-8111-111111111111
            clientId: port1/principals/example/oauth-clients/11111111-1111-4111-8111-111111111111
            etag: '"1"'
            clientName: Example dashboard
            redirectUris:
              - https://app.example.com/oauth/callback
            grantTypes:
              - authorization_code
              - refresh_token
            responseTypes:
              - code
            tokenEndpointAuthMethod: client_secret_post
            requiresPkce: true
            ownerId: port1/principals/example
            clientSecret: example-only-generated-client-secret
      headers:
        ETag:
          $ref: /docs/references/headers/ETag.json
    '400':
      description: Invalid request payload
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: BAD_REQUEST
            code: BAD_REQUEST
            message: Check the request fields and use the required request headers.
    '401':
      description: Unauthorized - invalid or missing authentication token
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: UNAUTHORIZED
            code: UNAUTHORIZED
            message: Sign in before managing OAuth clients.
    '403':
      description: Current OAuth client management permission denied.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: FORBIDDEN
            code: FORBIDDEN
            message: You do not have permission to manage this OAuth client.
    '404':
      description: Client ID does not exist.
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
    '412':
      description: The client version is stale.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: PRECONDITION_FAILED
            code: PRECONDITION_FAILED
            message: The resource changed; read its latest etag before retrying.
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
    '428':
      description: If-Match is required for replacement.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: PRECONDITION_REQUIRED
            code: PRECONDITION_REQUIRED
            message: Read the resource and send its strong etag in If-Match.
    '500':
      description: Internal server error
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
  summary: Upsert OAuth Client
  parameters:
    - $ref: /docs/references/parameters/IdempotencyKey.json
    - $ref: /docs/references/parameters/ConditionalIfMatch.json
```

## Linked components

- [ETag.json](/docs/references/headers/ETag.json)
- [ConditionalIfMatch.json](/docs/references/parameters/ConditionalIfMatch.json)
- [IdempotencyKey.json](/docs/references/parameters/IdempotencyKey.json)
- [Error.json](/docs/references/schemas/Error.json)
- [UpsertOAuthClientRequest.json](/docs/references/schemas/UpsertOAuthClientRequest.json)
- [UpsertOAuthClientResponse.json](/docs/references/schemas/UpsertOAuthClientResponse.json)

Follow only the linked components needed for this operation. [Schema directory](/docs/for-ai/schemas.md). [Auth guide](/docs/for-ai/guides/authentication-and-dcr.md).
