# deletePlugin

DELETE `/{namespace}/{principalType}/{principalId}/plugins/{pluginId}`

Delete Plugin

Delete an existing plugin with its observed strong etag. A committed key replays its deletion; a new deletion intent after removal returns 404. No body is accepted and replay never re-admits a transport.

## Authorization

```yaml
path: /{namespace}/{principalType}/{principalId}/plugins/{pluginId}
runtimePath: /{namespace}/{principalType}/{principalId}/plugins/{pluginId}
method: DELETE
operationId: deletePlugin
security:
  - oauth2: []
  - bearerAuth: []
delegated: false
resourcePermissionRequired: true
```

## Complete operation contract

```yaml
path: /{namespace}/{principalType}/{principalId}/plugins/{pluginId}
delete:
  operationId: deletePlugin
  summary: Delete Plugin
  tags:
    - Plugins
  description: >-
    Delete an existing plugin with its observed strong etag. A committed key replays its deletion; a
    new deletion intent after removal returns 404. No body is accepted and replay never re-admits a
    transport.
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
    - $ref: /docs/references/parameters/IdempotencyKey.json
    - $ref: /docs/references/parameters/IfMatch.json
  responses:
    '200':
      description: Plugin deleted
    '400':
      description: Invalid mutation request or unexpected body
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
    '403':
      description: The caller may not mutate this plugin
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: FORBIDDEN
            code: FORBIDDEN
            message: The current principal may not change this plugin.
    '404':
      description: The existing plugin was not found
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: NOT_FOUND
            code: NOT_FOUND
            message: The requested plugin does not exist or is not visible.
    '409':
      description: The key is in flight or the connection scope already exists
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: CONFLICT
            code: CONFLICT
            message: This connection registration exists; read its id and etag before replacing it.
    '412':
      description: The observed plugin revision is stale
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: PRECONDITION_FAILED
            code: PRECONDITION_FAILED
            message: The plugin changed; read it again and send its current etag.
    '422':
      description: The key was used for a different request
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: UNPROCESSABLE_ENTITY
            code: IDEMPOTENCY_KEY_REUSED
            message: Use a new idempotency key for a different registration intent.
    '428':
      description: If-Match is required for replacement
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: PRECONDITION_REQUIRED
            code: PRECONDITION_REQUIRED
            message: Read the existing plugin and send its strong etag in If-Match.
    '500':
      description: Plugin persistence failed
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

- [IdempotencyKey.json](/docs/references/parameters/IdempotencyKey.json)
- [IfMatch.json](/docs/references/parameters/IfMatch.json)
- [Error.json](/docs/references/schemas/Error.json)

Follow only the linked components needed for this operation. [Schema directory](/docs/for-ai/schemas.md). [Auth guide](/docs/for-ai/guides/authentication-and-dcr.md).
