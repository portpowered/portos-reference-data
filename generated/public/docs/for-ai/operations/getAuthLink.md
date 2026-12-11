# getAuthLink

GET `/auth-links/{id}`

Get an auth link

Returns the authorized stored link, including drafts, with its current strong etag.

## Authorization

```yaml
path: /auth-links/{id}
runtimePath: /auth-links/{id}
method: GET
operationId: getAuthLink
security:
  - oauth2: []
  - bearerAuth: []
delegated: false
resourcePermissionRequired: true
```

## Complete operation contract

```yaml
path: /auth-links/{id}
parameters:
  - name: id
    in: path
    required: true
    description: Full auth link ID, URL encoded as one path segment.
    schema:
      type: string
get:
  operationId: getAuthLink
  summary: Get an auth link
  description: Returns the authorized stored link, including drafts, with its current strong etag.
  tags:
    - Auth Links
  x-portos-delegated: false
  x-portos-resource-permission: true
  security:
    - oauth2: []
    - bearerAuth: []
  responses:
    '200':
      description: The authorized auth link.
      headers:
        ETag:
          $ref: /docs/references/headers/ETag.json
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/AuthLink.json
          example:
            id: port1/principals/user123/auth-links/abc-123
            status: CONNECTED
            associatedPluginId: port1/systems/zero/plugins/example
            authorizationVariantId: portos-oauth
            regionalizationId: global
            associatedSecrets: []
            etag: '"1"'
    '404':
      description: Auth link not found.
```

## Linked components

- [ETag.json](/docs/references/headers/ETag.json)
- [AuthLink.json](/docs/references/schemas/AuthLink.json)

Follow only the linked components needed for this operation. [Schema directory](/docs/for-ai/schemas.md). [Auth guide](/docs/for-ai/guides/authentication-and-dcr.md).
