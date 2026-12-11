# getPlugin

GET `/{namespace}/{principalType}/{principalId}/plugins/{pluginId}`

Get Plugin

Return the exact authorized canonical plugin through the query service, including its strong etag and public declaration. Credentials are never expanded by this item read.

## Authorization

```yaml
path: /{namespace}/{principalType}/{principalId}/plugins/{pluginId}
runtimePath: /{namespace}/{principalType}/{principalId}/plugins/{pluginId}
method: GET
operationId: getPlugin
security:
  - oauth2: []
  - bearerAuth: []
delegated: false
resourcePermissionRequired: true
```

## Complete operation contract

```yaml
path: /{namespace}/{principalType}/{principalId}/plugins/{pluginId}
get:
  operationId: getPlugin
  summary: Get Plugin
  tags:
    - Plugins
  description: >-
    Return the exact authorized canonical plugin through the query service, including its strong
    etag and public declaration. Credentials are never expanded by this item read.
  parameters:
    - name: namespace
      in: path
      required: true
      description: Resource namespace
      schema:
        type: string
      example: port1
    - name: principalType
      in: path
      required: true
      description: Principal type
      schema:
        type: string
      example: principals
    - name: principalId
      in: path
      required: true
      description: Principal identifier
      schema:
        type: string
      example: example
    - name: pluginId
      in: path
      required: true
      description: Plugin resource identifier
      schema:
        type: string
      example: plugin-id
  responses:
    '200':
      description: Canonical plugin resource
      headers:
        ETag:
          $ref: /docs/references/headers/ETag.json
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Plugin.json
          example:
            id: port1/principals/example/plugins/plugin-id
            type: WEBSOCKET
            etag: '"1"'
            active: false
            connectionId: ''
    '400':
      description: Invalid plugin identifier
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: BAD_REQUEST
            code: BAD_REQUEST
            message: Send a complete writable registration and valid required headers.
    '401':
      description: Authentication is required
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: UNAUTHORIZED
            code: UNAUTHORIZED
            message: Sign in before reading or changing a plugin.
    '404':
      description: No authorized plugin has this identity
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: NOT_FOUND
            code: NOT_FOUND
            message: The requested plugin does not exist or is not visible.
    '500':
      description: The plugin query failed
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: INTERNAL_SERVER_ERROR
            code: INTERNAL
            message: The registration could not be committed; retry the same keyed request.
  x-portos-delegated: false
  x-portos-resource-permission: true
  security:
    - oauth2: []
    - bearerAuth: []
```

## Linked components

- [ETag.json](/docs/references/headers/ETag.json)
- [Error.json](/docs/references/schemas/Error.json)
- [Plugin.json](/docs/references/schemas/Plugin.json)

Follow only the linked components needed for this operation. [Schema directory](/docs/for-ai/schemas.md). [Auth guide](/docs/for-ai/guides/authentication-and-dcr.md).
