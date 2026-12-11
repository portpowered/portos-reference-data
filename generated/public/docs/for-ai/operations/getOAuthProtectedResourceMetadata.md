# getOAuthProtectedResourceMetadata

GET `/.well-known/oauth-protected-resource`

OAuth protected resource metadata

Returns OAuth 2.0 Protected Resource Metadata as defined by RFC 9728. This endpoint is publicly accessible and does not require authentication. Responses are cached for one hour.


## Authorization

```yaml
path: /.well-known/oauth-protected-resource
runtimePath: /.well-known/oauth-protected-resource
method: GET
operationId: getOAuthProtectedResourceMetadata
security: []
delegated: false
resourcePermissionRequired: false
```

## Complete operation contract

```yaml
path: /.well-known/oauth-protected-resource
get:
  operationId: getOAuthProtectedResourceMetadata
  tags:
    - OAuth flows
  summary: OAuth protected resource metadata
  description: >
    Returns OAuth 2.0 Protected Resource Metadata as defined by RFC 9728. This endpoint is publicly
    accessible and does not require authentication. Responses are cached for one hour.
  security: []
  responses:
    '200':
      description: Protected resource metadata retrieved successfully
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/OAuthProtectedResourceMetadata.json
          example:
            key: value
  x-portos-delegated: false
  x-portos-resource-permission: false
```

## Linked components

- [OAuthProtectedResourceMetadata.json](/docs/references/schemas/OAuthProtectedResourceMetadata.json)

Follow only the linked components needed for this operation. [Schema directory](/docs/for-ai/schemas.md). [Auth guide](/docs/for-ai/guides/authentication-and-dcr.md).
