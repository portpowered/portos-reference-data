# listTokens

GET `/tokens`

Enumerate Tokens

Lists tokens owned by the authenticated principal. A principal may only list tokens they own.


Requires a signed user/session or the existing authenticated client flow. The anonymous DCR delegated device profile cannot invoke this operation.

## Authorization

```yaml
path: /tokens
runtimePath: /tokens
method: GET
operationId: listTokens
security:
  - oauth2: []
  - bearerAuth: []
delegated: false
resourcePermissionRequired: true
```

## Complete operation contract

```yaml
path: /tokens
get:
  operationId: listTokens
  tags:
    - Tokens
  description: >-
    Lists tokens owned by the authenticated principal. A principal may only list tokens they own.



    Requires a signed user/session or the existing authenticated client flow. The anonymous DCR
    delegated device profile cannot invoke this operation.
  parameters:
    - $ref: /docs/references/parameters/NextTokenQuery.json
    - name: maxResults
      in: query
      description: Maximum number of results to return
      required: false
      schema:
        type: integer
        minimum: 1
        maximum: 100
    - $ref: /docs/references/parameters/ExpandQuery.json
  responses:
    '200':
      description: Tokens retrieved successfully
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/EnumerateTokensResponse.json
          example:
            results:
              - id: port1/principals/account-example/tokens/2bd72e5c-2608-4e37-b269-92b0a535916c
                etag: '"1"'
                expires_at: '2026-10-28T12:00:00Z'
                subject: port1/principals/account-example
                created_at: '2026-10-27T12:00:00Z'
                client_id: port1/systems/zero/oauth-clients/website-access-key
                label: Plugin reviewer
                purpose: WEBSITE_LOGIN
            paginationContext: {}
    '400':
      description: Bad request
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            message: Bad request
            code: BAD_REQUEST
            family: BAD_REQUEST
    '401':
      description: Unauthorized
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            message: Unauthorized
            code: UNAUTHORIZED
            family: AUTHENTICATION
    '403':
      description: Forbidden - not allowed to list tokens
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            message: Forbidden - not allowed to list tokens
            code: INSUFFICIENT_PERMISSIONS
            family: PERMISSION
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
  summary: Enumerate Tokens
```

## Linked components

- [ExpandQuery.json](/docs/references/parameters/ExpandQuery.json)
- [NextTokenQuery.json](/docs/references/parameters/NextTokenQuery.json)
- [EnumerateTokensResponse.json](/docs/references/schemas/EnumerateTokensResponse.json)
- [Error.json](/docs/references/schemas/Error.json)

Follow only the linked components needed for this operation. [Schema directory](/docs/for-ai/schemas.md). [Auth guide](/docs/for-ai/guides/authentication-and-dcr.md).
