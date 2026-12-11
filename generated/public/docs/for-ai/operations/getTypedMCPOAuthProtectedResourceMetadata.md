# getTypedMCPOAuthProtectedResourceMetadata

GET `/.well-known/oauth-protected-resource/mcp/typed`

Typed MCP OAuth protected resource metadata

Returns OAuth 2.0 Protected Resource Metadata for the typed-tools MCP endpoint as defined by RFC 9728. It names the typed endpoint's resource and lists only the scopes its tools require. This endpoint is publicly accessible and does not require authentication. Responses are cached for one hour.


## Authorization

```yaml
path: /.well-known/oauth-protected-resource/mcp/typed
runtimePath: /.well-known/oauth-protected-resource/mcp/typed
method: GET
operationId: getTypedMCPOAuthProtectedResourceMetadata
security: []
delegated: false
resourcePermissionRequired: false
```

## Complete operation contract

```yaml
path: /.well-known/oauth-protected-resource/mcp/typed
get:
  operationId: getTypedMCPOAuthProtectedResourceMetadata
  tags:
    - OAuth flows
  summary: Typed MCP OAuth protected resource metadata
  description: >
    Returns OAuth 2.0 Protected Resource Metadata for the typed-tools MCP endpoint as defined by RFC
    9728. It names the typed endpoint's resource and lists only the scopes its tools require. This
    endpoint is publicly accessible and does not require authentication. Responses are cached for
    one hour.
  security: []
  responses:
    '200':
      description: Typed MCP protected resource metadata retrieved successfully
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
