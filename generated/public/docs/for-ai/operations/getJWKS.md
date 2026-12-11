# getJWKS

GET `/.well-known/jwks.json`

JSON Web Key Set

Returns the JSON Web Key Set (JWKS) containing the public keys used to verify JWT signatures. This endpoint is publicly accessible and does not require authentication. Responses are cached for one hour.


## Authorization

```yaml
path: /.well-known/jwks.json
runtimePath: /.well-known/jwks.json
method: GET
operationId: getJWKS
security: []
delegated: false
resourcePermissionRequired: false
```

## Complete operation contract

```yaml
path: /.well-known/jwks.json
get:
  operationId: getJWKS
  tags:
    - OAuth flows
  summary: JSON Web Key Set
  description: >
    Returns the JSON Web Key Set (JWKS) containing the public keys used to verify JWT signatures.
    This endpoint is publicly accessible and does not require authentication. Responses are cached
    for one hour.
  security: []
  responses:
    '200':
      description: JWKS retrieved successfully
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/JsonWebKeySet.json
          example:
            key: value
  x-portos-delegated: false
  x-portos-resource-permission: false
```

## Linked components

- [JsonWebKeySet.json](/docs/references/schemas/JsonWebKeySet.json)

Follow only the linked components needed for this operation. [Schema directory](/docs/for-ai/schemas.md). [Auth guide](/docs/for-ai/guides/authentication-and-dcr.md).
