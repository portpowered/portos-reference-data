# listOAuthClientSecrets

GET `/{namespace}/{principalType}/{principalId}/oauth-clients/{clientId}/secrets`

List OAuth Client Secrets

Lists active masked secrets for the selected OAuth client. Plaintext and hashes are never returned.

## Authorization

```yaml
path: /{namespace}/{principalType}/{principalId}/oauth-clients/{clientId}/secrets
runtimePath: /{namespace}/{principalType}/{principalId}/oauth-clients/{clientId}/secrets
method: GET
operationId: listOAuthClientSecrets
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
get:
  operationId: listOAuthClientSecrets
  tags:
    - Clients
  summary: List OAuth Client Secrets
  description: >-
    Lists active masked secrets for the selected OAuth client. Plaintext and hashes are never
    returned.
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
    - $ref: /docs/references/parameters/NextTokenQuery.json
    - $ref: /docs/references/parameters/MaxResultsQuery.json
  responses:
    '200':
      description: List OAuth Client Secrets response.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/ListOAuthClientSecretsResponse.json
          example:
            results:
              - id: 22222222-2222-4222-8222-222222222222
                clientId: port1/principals/example/oauth-clients/11111111-1111-4111-8111-111111111111
                etag: '"1"'
                maskedPreview: '***example'
                createdAt: '2026-10-27T12:00:00Z'
            paginationContext:
              maxResults: 50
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
```

## Linked components

- [MaxResultsQuery.json](/docs/references/parameters/MaxResultsQuery.json)
- [NextTokenQuery.json](/docs/references/parameters/NextTokenQuery.json)
- [Error.json](/docs/references/schemas/Error.json)
- [ListOAuthClientSecretsResponse.json](/docs/references/schemas/ListOAuthClientSecretsResponse.json)

Follow only the linked components needed for this operation. [Schema directory](/docs/for-ai/schemas.md). [Auth guide](/docs/for-ai/guides/authentication-and-dcr.md).
