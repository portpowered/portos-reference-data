# getToken

GET `/{namespace}/{principalType}/{principalId}/tokens/{tokenId}`

Get Token

Returns token metadata and its strong version, without the bearer credential.

## Authorization

```yaml
path: /{namespace}/{principalType}/{principalId}/tokens/{tokenId}
runtimePath: /{namespace}/{principalType}/{principalId}/tokens/{tokenId}
method: GET
operationId: getToken
security:
  - oauth2: []
  - bearerAuth: []
delegated: false
resourcePermissionRequired: true
```

## Complete operation contract

```yaml
path: /{namespace}/{principalType}/{principalId}/tokens/{tokenId}
get:
  operationId: getToken
  tags:
    - Tokens
  description: Returns token metadata and its strong version, without the bearer credential.
  parameters:
    - name: tokenId
      in: path
      required: true
      schema:
        type: string
      description: The token identifier (partial ID)
    - name: namespace
      required: true
      in: path
      schema:
        type: string
      description: The namespace of the principal
    - name: principalType
      required: true
      in: path
      schema:
        type: string
      description: The type of principal
    - name: principalId
      required: true
      in: path
      schema:
        type: string
      description: The ID of the principal
  responses:
    '200':
      description: >-
        Stored resource returned; authorized retries replay the same committed response for 24
        hours.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/TokenListItem.json
          example:
            id: port1/principals/account-example/tokens/2bd72e5c-2608-4e37-b269-92b0a535916c
            etag: '"1"'
            expires_at: '2026-10-28T12:00:00Z'
            subject: port1/principals/account-example
            created_at: '2026-10-27T12:00:00Z'
            client_id: port1/systems/zero/oauth-clients/website-access-key
            label: Plugin reviewer
            purpose: WEBSITE_LOGIN
      headers:
        ETag:
          description: Strong entity tag matching the response body.
          schema:
            type: string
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
      description: Permission denied.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: FORBIDDEN
            code: FORBIDDEN
            message: The caller cannot access this resource; use an authorized account.
    '404':
      description: Token not found.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: NOT_FOUND
            code: NOT_FOUND
            message: The addressed resource does not exist; verify its identifier.
  x-portos-delegated: false
  x-portos-resource-permission: true
  security:
    - oauth2: []
    - bearerAuth: []
  summary: Get Token
```

## Linked components

- [Error.json](/docs/references/schemas/Error.json)
- [TokenListItem.json](/docs/references/schemas/TokenListItem.json)

Follow only the linked components needed for this operation. [Schema directory](/docs/for-ai/schemas.md). [Auth guide](/docs/for-ai/guides/authentication-and-dcr.md).
