# getOAuthAuthorizationServerMetadata

GET `/.well-known/oauth-authorization-server`

Discover OAuth and DCR endpoints

Discover the canonical issuer and endpoints for the deployed environment. Public REST grants use issuer as resource; MCP grants use issuer/mcp. CIMD client IDs must be public HTTPS metadata URLs. Registration is anonymous; device access requires user consent.

## Authorization

```yaml
path: /.well-known/oauth-authorization-server
runtimePath: /.well-known/oauth-authorization-server
method: GET
operationId: getOAuthAuthorizationServerMetadata
security: []
delegated: false
resourcePermissionRequired: false
```

## Complete operation contract

```yaml
path: /.well-known/oauth-authorization-server
get:
  operationId: getOAuthAuthorizationServerMetadata
  tags:
    - OAuth flows
  summary: Discover OAuth and DCR endpoints
  security: []
  x-portos-delegated: false
  x-portos-resource-permission: false
  description: >-
    Discover the canonical issuer and endpoints for the deployed environment. Public REST grants use
    issuer as resource; MCP grants use issuer/mcp. CIMD client IDs must be public HTTPS metadata
    URLs. Registration is anonymous; device access requires user consent.
  responses:
    '200':
      description: Authorization server metadata.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/OAuthAuthorizationServerMetadata.json
          example:
            issuer: https://auth.portoperatingsystem.com
            authorization_endpoint: https://auth.portoperatingsystem.com/oauth/authorize
            token_endpoint: https://auth.portoperatingsystem.com/auth/token
            revocation_endpoint: https://auth.portoperatingsystem.com/auth/revoke
            device_authorization_endpoint: https://auth.portoperatingsystem.com/auth/device-authorization
            scopes_supported:
              - endpoint:read
              - message:send
            registration_endpoint: https://auth.portoperatingsystem.com/oauth/register
            jwks_uri: https://auth.portoperatingsystem.com/.well-known/jwks.json
            code_challenge_methods_supported:
              - S256
            token_endpoint_auth_methods_supported:
              - none
            client_id_metadata_document_supported: true
            authorization_response_iss_parameter_supported: true
            dpop_signing_alg_values_supported:
              - ES256
              - ES384
              - ES512
              - RS256
              - RS384
              - RS512
              - EdDSA
```

## Linked components

- [OAuthAuthorizationServerMetadata.json](/docs/references/schemas/OAuthAuthorizationServerMetadata.json)

Follow only the linked components needed for this operation. [Schema directory](/docs/for-ai/schemas.md). [Auth guide](/docs/for-ai/guides/authentication-and-dcr.md).
