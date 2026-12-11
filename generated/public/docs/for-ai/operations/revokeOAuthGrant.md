# revokeOAuthGrant

POST `/auth/revoke`

Revoke a delegated REST or MCP grant

Possession of the matching refresh token proves revocation authority. The endpoint invalidates the grant family; it does not delete the client or other users' grants.

## Authorization

```yaml
path: /auth/revoke
runtimePath: /auth/revoke
method: POST
operationId: revokeOAuthGrant
security: []
delegated: false
resourcePermissionRequired: false
```

## Complete operation contract

```yaml
path: /auth/revoke
post:
  operationId: revokeOAuthGrant
  tags:
    - Tokens
  summary: Revoke a delegated REST or MCP grant
  security: []
  x-portos-delegated: false
  x-portos-resource-permission: false
  description: >-
    Possession of the matching refresh token proves revocation authority. The endpoint invalidates
    the grant family; it does not delete the client or other users' grants.
  requestBody:
    required: true
    content:
      application/x-www-form-urlencoded:
        schema:
          $ref: /docs/references/schemas/RevokeTokenRequest.json
        example:
          token: port1/principals/example
          client_id: dcr_example
  responses:
    '200':
      description: Grant revoked or token was already invalid.
    '400':
      description: Invalid request or client mismatch.
    '503':
      description: Revocation storage unavailable; do not claim success.
```

## Linked components

- [RevokeTokenRequest.json](/docs/references/schemas/RevokeTokenRequest.json)

Follow only the linked components needed for this operation. [Schema directory](/docs/for-ai/schemas.md). [Auth guide](/docs/for-ai/guides/authentication-and-dcr.md).
