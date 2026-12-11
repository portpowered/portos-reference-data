# listAuthLinks

GET `/auth-links`

Enumerate Auth Links

Lists all auth links

Requires a signed user/session or the existing authenticated client flow. The anonymous DCR delegated device profile cannot invoke this operation.

## Authorization

```yaml
path: /auth-links
runtimePath: /auth-links
method: GET
operationId: listAuthLinks
security:
  - oauth2: []
  - bearerAuth: []
delegated: false
resourcePermissionRequired: true
```

## Complete operation contract

```yaml
path: /auth-links
get:
  operationId: listAuthLinks
  tags:
    - Auth Links
  description: >-
    Lists all auth links


    Requires a signed user/session or the existing authenticated client flow. The anonymous DCR
    delegated device profile cannot invoke this operation.
  responses:
    '200':
      description: Auth links retrieved successfully
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/EnumerateAuthLinksResponse.json
          example:
            results: []
            paginationContext:
              nextToken: abc123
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
  parameters:
    - name: status
      in: query
      description: >-
        Collection visibility. Defaults to CONNECTED. Use DRAFT to list incomplete drafts, or '*' to
        include all authorized auth links. Exact id reads ignore this filter.
      required: false
      schema:
        type: string
        enum:
          - DRAFT
          - CONNECTED
          - '*'
        default: CONNECTED
    - name: pluginId
      in: query
      description: Only return auth links for this plugin.
      required: false
      schema:
        type: string
    - $ref: /docs/references/parameters/ExpandQuery.json
    - $ref: /docs/references/parameters/NextTokenQuery.json
    - name: maxResults
      in: query
      description: Maximum number of results to return.
      required: false
      schema:
        type: integer
        minimum: 1
        maximum: 100
      examples:
        page-size:
          value: 50
  x-portos-delegated: false
  x-portos-resource-permission: true
  security:
    - oauth2: []
    - bearerAuth: []
  summary: Enumerate Auth Links
```

## Linked components

- [ExpandQuery.json](/docs/references/parameters/ExpandQuery.json)
- [NextTokenQuery.json](/docs/references/parameters/NextTokenQuery.json)
- [EnumerateAuthLinksResponse.json](/docs/references/schemas/EnumerateAuthLinksResponse.json)
- [Error.json](/docs/references/schemas/Error.json)

Follow only the linked components needed for this operation. [Schema directory](/docs/for-ai/schemas.md). [Auth guide](/docs/for-ai/guides/authentication-and-dcr.md).
