# upsertPlugin

POST `/plugins`

Upsert Plugin

Creates a server-assigned plugin or fully replaces an existing registration named by id. Every write requires Idempotency-Key; replacement requires the last observed strong If-Match.

A connection identity is host-assigned from authenticated principal, client and transport; an occupied scope cannot be created again without naming its existing id and etag. Replaying a committed write returns the retained entity without readmitting, disconnecting or altering its live transport connection. Credentials are never returned.

External WEBSOCKET and HTTP providers submit the connection branch with a public V2 manifest before connecting or discovering routes. The connection branch is mutually exclusive with plugin and credential fields; its identity is derived from the authenticated principal, client identity and transport. An absent or invalid declaration is a 400 INVALID_PLUGIN_MANIFEST and writes nothing.

Custom webservice and Apple push registrations use the plugin branch and also require manifestDocument. Their existing routing URL and credential fields remain authoritative; the public declaration cannot override deployment routing or credential values.

Requires a signed user/session or the existing authenticated client flow. The anonymous DCR delegated device profile cannot invoke this operation.

## Authorization

```yaml
path: /plugins
runtimePath: /plugins
method: POST
operationId: upsertPlugin
security:
  - oauth2: []
  - bearerAuth: []
delegated: false
resourcePermissionRequired: true
```

## Complete operation contract

```yaml
path: /plugins
post:
  operationId: upsertPlugin
  tags:
    - Plugins
  description: >-
    Creates a server-assigned plugin or fully replaces an existing registration named by id. Every
    write requires Idempotency-Key; replacement requires the last observed strong If-Match.


    A connection identity is host-assigned from authenticated principal, client and transport; an
    occupied scope cannot be created again without naming its existing id and etag. Replaying a
    committed write returns the retained entity without readmitting, disconnecting or altering its
    live transport connection. Credentials are never returned.


    External WEBSOCKET and HTTP providers submit the connection branch with a public V2 manifest
    before connecting or discovering routes. The connection branch is mutually exclusive with plugin
    and credential fields; its identity is derived from the authenticated principal, client identity
    and transport. An absent or invalid declaration is a 400 INVALID_PLUGIN_MANIFEST and writes
    nothing.


    Custom webservice and Apple push registrations use the plugin branch and also require
    manifestDocument. Their existing routing URL and credential fields remain authoritative; the
    public declaration cannot override deployment routing or credential values.


    Requires a signed user/session or the existing authenticated client flow. The anonymous DCR
    delegated device profile cannot invoke this operation.
  parameters:
    - $ref: /docs/references/parameters/IdempotencyKey.json
    - $ref: /docs/references/parameters/ConditionalIfMatch.json
  requestBody:
    required: true
    content:
      application/json:
        schema:
          $ref: /docs/references/schemas/UpsertPluginRequest.json
        examples:
          websocket:
            summary: Admit a caller-scoped external WebSocket provider before opening its socket
            value:
              connection:
                type: WEBSOCKET
                manifestDocument: >-
                  {"schemaVersion":"2","id":"example-provider","name":"Example
                  provider","pluginVersion":"1.0.0","classification":"developer","icon":"server","auth":{"type":"NONE","setup":false,"refresh":false,"challenges":false,"pkce":false},"operations":{"routeDiscovery":false,"groupDiscovery":false,"stateQuery":false,"stateReporting":false},"supportedCapabilityInterfaces":[],"profiles":[]}
          webservice:
            summary: Register a custom service and its new write-only OAuth client credential
            value:
              manifestDocument: >-
                {"schemaVersion":"2","id":"example-provider","name":"Example
                provider","pluginVersion":"1.0.0","classification":"developer","icon":"server","auth":{"type":"NONE","setup":false,"refresh":false,"challenges":false,"pkce":false},"operations":{"routeDiscovery":false,"groupDiscovery":false,"stateQuery":false,"stateReporting":false},"supportedCapabilityInterfaces":[],"profiles":[]}
              plugin:
                type: WEBSERVICE
                name:
                  type: PLAIN
                  value: Example service
                routingIdentifier: https://provider.example/events
                oauthConnectionData:
                  clientId: example-client
                  clientSecret: example-write-only-secret
                  redirectUri: https://provider.example/authorize
                  tokenUrl: https://provider.example/token
          applePush:
            summary: Register an Apple notification service using an existing owned credential
            value:
              manifestDocument: >-
                {"schemaVersion":"2","id":"example-provider","name":"Example
                provider","pluginVersion":"1.0.0","classification":"developer","icon":"server","auth":{"type":"NONE","setup":false,"refresh":false,"challenges":false,"pkce":false},"operations":{"routeDiscovery":false,"groupDiscovery":false,"stateQuery":false,"stateReporting":false},"supportedCapabilityInterfaces":[],"profiles":[]}
              plugin:
                type: APPLE_PUSH_NOTIFICATION
                bundleId: com.example.app
                environment: DEVELOPMENT
                teamId: TEAM123
                keyId: KEY123
                topic: com.example.app
              secretReferenceId: port1/principals/example/secrets/apns-key
  responses:
    '200':
      description: Canonical plugin stored atomically with its public declaration and credentials
      headers:
        ETag:
          $ref: /docs/references/headers/ETag.json
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/UpsertPluginResponse.json
          example:
            id: port1/principals/example/plugins/example
            type: WEBSOCKET
            etag: '"1"'
            active: false
            connectionId: ''
    '400':
      description: Invalid request payload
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
      description: Internal server error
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
  summary: Upsert Plugin
```

## Linked components

- [ETag.json](/docs/references/headers/ETag.json)
- [ConditionalIfMatch.json](/docs/references/parameters/ConditionalIfMatch.json)
- [IdempotencyKey.json](/docs/references/parameters/IdempotencyKey.json)
- [Error.json](/docs/references/schemas/Error.json)
- [UpsertPluginRequest.json](/docs/references/schemas/UpsertPluginRequest.json)
- [UpsertPluginResponse.json](/docs/references/schemas/UpsertPluginResponse.json)

Follow only the linked components needed for this operation. [Schema directory](/docs/for-ai/schemas.md). [Auth guide](/docs/for-ai/guides/authentication-and-dcr.md).
