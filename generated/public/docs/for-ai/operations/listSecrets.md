# listSecrets

GET `/secrets`

Enumerate Secrets

Lists all secrets

Requires a signed user/session or the existing authenticated client flow. The anonymous DCR delegated device profile cannot invoke this operation.

## Authorization

```yaml
path: /secrets
runtimePath: /secrets
method: GET
operationId: listSecrets
security:
  - oauth2: []
  - bearerAuth: []
delegated: false
resourcePermissionRequired: true
```

## Complete operation contract

```yaml
path: /secrets
get:
  operationId: listSecrets
  tags:
    - Secrets
  description: >-
    Lists all secrets


    Requires a signed user/session or the existing authenticated client flow. The anonymous DCR
    delegated device profile cannot invoke this operation.
  parameters:
    - name: id
      in: query
      description: The ID of the secret to get
      required: false
      schema:
        type: string
    - name: owner
      in: query
      description: The owner of the secrets to get
      required: false
      schema:
        type: string
    - $ref: /docs/references/parameters/NextTokenQuery.json
    - name: maxResults
      in: query
      description: The maximum number of results to return
      required: false
      schema:
        type: integer
        minimum: 1
        maximum: 100
    - $ref: /docs/references/parameters/ExpandQuery.json
  responses:
    '200':
      description: Secrets retrieved successfully
      headers:
        ETag:
          $ref: /docs/references/headers/ETag.json
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/EnumerateSecretsResponse.json
          example:
            results:
              - id: port1/principals/alice/secrets/provider-key
                type: API_KEY
                ownerId: port1/principals/alice
                etag: '"1"'
            paginationContext:
              nextToken: ''
    '500':
      description: Internal server error
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            message: Internal server error
            code: INTERNAL
            family: INTERNAL_SERVER_ERROR
  x-portos-delegated: false
  x-portos-resource-permission: true
  security:
    - oauth2: []
    - bearerAuth: []
  summary: Enumerate Secrets
```

## Linked components

- [ETag.json](/docs/references/headers/ETag.json)
- [ExpandQuery.json](/docs/references/parameters/ExpandQuery.json)
- [NextTokenQuery.json](/docs/references/parameters/NextTokenQuery.json)
- [EnumerateSecretsResponse.json](/docs/references/schemas/EnumerateSecretsResponse.json)
- [Error.json](/docs/references/schemas/Error.json)

Follow only the linked components needed for this operation. [Schema directory](/docs/for-ai/schemas.md). [Auth guide](/docs/for-ai/guides/authentication-and-dcr.md).
