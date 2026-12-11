# getMCPOAuthProtectedResourceMetadata

GET `/.well-known/oauth-protected-resource/mcp`

MCP OAuth protected resource metadata

Returns OAuth 2.0 Protected Resource Metadata for the MCP endpoint as defined by RFC 9728. This endpoint is publicly accessible and does not require authentication. Responses are cached for one hour.


## Authorization

```yaml
path: /.well-known/oauth-protected-resource/mcp
runtimePath: /.well-known/oauth-protected-resource/mcp
method: GET
operationId: getMCPOAuthProtectedResourceMetadata
security: []
delegated: false
resourcePermissionRequired: false
```

## Complete operation contract

```yaml
path: /.well-known/oauth-protected-resource/mcp
get:
  operationId: getMCPOAuthProtectedResourceMetadata
  tags:
    - OAuth flows
  summary: MCP OAuth protected resource metadata
  description: >
    Returns OAuth 2.0 Protected Resource Metadata for the MCP endpoint as defined by RFC 9728. This
    endpoint is publicly accessible and does not require authentication. Responses are cached for
    one hour.
  security: []
  responses:
    '200':
      description: MCP protected resource metadata retrieved successfully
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
