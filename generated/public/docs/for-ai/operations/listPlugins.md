# listPlugins

GET `/plugins`

List Plugins

Lists all available plugins

Requires a signed user/session or the existing authenticated client flow. The anonymous DCR delegated device profile cannot invoke this operation.

## Authorization

```yaml
path: /plugins
runtimePath: /plugins
method: GET
operationId: listPlugins
security:
  - oauth2: []
  - bearerAuth: []
delegated: false
resourcePermissionRequired: true
```

## Complete operation contract

```yaml
path: /plugins
get:
  operationId: listPlugins
  tags:
    - Plugins
  description: >-
    Lists all available plugins


    Requires a signed user/session or the existing authenticated client flow. The anonymous DCR
    delegated device profile cannot invoke this operation.
  parameters:
    - name: expand
      in: query
      description: >-
        Space-delimited unique projection tokens. metadata expands the public provider declaration;
        oauth.clientSecret requests the protected OAuth credential projection under its existing
        authorization rules. Omit this parameter for the default catalog representation.
      required: false
      schema:
        type: array
        minItems: 1
        uniqueItems: true
        items:
          $ref: /docs/references/schemas/PluginExpansion.json
      style: spaceDelimited
      explode: false
    - name: id
      in: query
      description: Full path ID of a specific plugin to retrieve (e.g. port1/systems/zero/plugins/{uuid})
      required: false
      schema:
        type: string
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
  responses:
    '200':
      description: Plugins retrieved successfully
      headers:
        ETag:
          $ref: /docs/references/headers/ETag.json
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/EnumeratePluginsResponse.json
          example:
            results: []
            paginationContext:
              nextToken: abc123
    '400':
      description: >-
        Unknown, repeated or malformed query parameter, out-of-range page size, or unsupported
        expansion token.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            code: BAD_REQUEST
            family: BAD_REQUEST
            message: unsupported plugin query parameter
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
  summary: List Plugins
```

## Linked components

- [ETag.json](/docs/references/headers/ETag.json)
- [NextTokenQuery.json](/docs/references/parameters/NextTokenQuery.json)
- [EnumeratePluginsResponse.json](/docs/references/schemas/EnumeratePluginsResponse.json)
- [Error.json](/docs/references/schemas/Error.json)
- [PluginExpansion.json](/docs/references/schemas/PluginExpansion.json)

Follow only the linked components needed for this operation. [Schema directory](/docs/for-ai/schemas.md). [Auth guide](/docs/for-ai/guides/authentication-and-dcr.md).
