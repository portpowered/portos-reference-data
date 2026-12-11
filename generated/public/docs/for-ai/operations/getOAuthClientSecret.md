# getOAuthClientSecret

GET `/{namespace}/{principalType}/{principalId}/oauth-clients/{clientId}/secrets/{secretId}`

Get OAuth Client Secret

Reads immutable masked secret metadata and its strong etag. Plaintext and hashes are never returned.

## Authorization

```yaml
path: >-
  /{namespace}/{principalType}/{principalId}/oauth-clients/{clientId}/secrets/{secretId}
runtimePath: >-
  /{namespace}/{principalType}/{principalId}/oauth-clients/{clientId}/secrets/{secretId}
method: GET
operationId: getOAuthClientSecret
security:
  - oauth2: []
  - bearerAuth: []
delegated: false
resourcePermissionRequired: true
```

## Complete operation contract

```yaml
path: /{namespace}/{principalType}/{principalId}/oauth-clients/{clientId}/secrets/{secretId}
parameters:
  - name: namespace
    in: path
    required: true
    description: Resource namespace. Port OS resource identifiers use port1.
    schema:
      type: string
      pattern: ^port1$
get:
  operationId: getOAuthClientSecret
  summary: Get OAuth Client Secret
  tags:
    - Clients
  description: >-
    Reads immutable masked secret metadata and its strong etag. Plaintext and hashes are never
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
    - name: secretId
      in: path
      required: true
      schema:
        type: string
      description: The ID of the OAuth client secret
  responses:
    '200':
      description: Secret metadata.
      headers:
        ETag:
          $ref: /docs/references/headers/ETag.json
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/OAuthClientSecretInfo.json
          example:
            id: 22222222-2222-4222-8222-222222222222
            clientId: port1/principals/example/oauth-clients/11111111-1111-4111-8111-111111111111
            etag: '"1"'
            maskedPreview: '***example'
            createdAt: '2026-10-27T12:00:00Z'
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
      description: OAuth client or secret not found.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: NOT_FOUND
            code: NOT_FOUND
            message: The OAuth client or secret does not exist; refresh the list.
  x-portos-delegated: false
  x-portos-resource-permission: true
  security:
    - oauth2: []
    - bearerAuth: []
```

## Linked components

- [ETag.json](/docs/references/headers/ETag.json)
- [Error.json](/docs/references/schemas/Error.json)
- [OAuthClientSecretInfo.json](/docs/references/schemas/OAuthClientSecretInfo.json)

Follow only the linked components needed for this operation. [Schema directory](/docs/for-ai/schemas.md). [Auth guide](/docs/for-ai/guides/authentication-and-dcr.md).
