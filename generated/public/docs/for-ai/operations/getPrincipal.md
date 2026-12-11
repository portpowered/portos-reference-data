# getPrincipal

GET `/principals/{principalId}`

Get Principal

Returns one authorized principal and its strong version.

## Authorization

```yaml
path: /principals/{principalId}
runtimePath: /principals/{principalId}
method: GET
operationId: getPrincipal
security:
  - oauth2: []
  - bearerAuth: []
delegated: false
resourcePermissionRequired: true
```

## Complete operation contract

```yaml
path: /principals/{principalId}
get:
  operationId: getPrincipal
  summary: Get Principal
  tags:
    - Principals
  description: Returns one authorized principal and its strong version.
  parameters:
    - name: principalId
      in: path
      required: true
      description: Server-assigned principal identifier or its final ID segment.
      schema:
        type: string
  responses:
    '200':
      description: >-
        Stored resource returned; authorized retries replay the same committed response for 24
        hours.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Principal.json
          example:
            id: port1/principals/7a5bb2d0-3725-4b6a-8ac2-cf92a79dce06
            ownerId: port1/principals/account-example
            name: Living room display
            etag: '"1"'
      headers:
        ETag:
          description: Strong entity tag matching the response body.
          schema:
            type: string
    '401':
      description: Authentication required.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: UNAUTHORIZED
            code: UNAUTHORIZED
            message: Authentication is required; sign in and retry.
    '403':
      description: Permission denied.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: FORBIDDEN
            code: FORBIDDEN
            message: The caller cannot access this resource; use an authorized account.
    '404':
      description: Principal not found.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: NOT_FOUND
            code: NOT_FOUND
            message: The addressed resource does not exist; verify its identifier.
  x-portos-delegated: false
  x-portos-resource-permission: true
  security:
    - oauth2: []
    - bearerAuth: []
```

## Linked components

- [Error.json](/docs/references/schemas/Error.json)
- [Principal.json](/docs/references/schemas/Principal.json)

Follow only the linked components needed for this operation. [Schema directory](/docs/for-ai/schemas.md). [Auth guide](/docs/for-ai/guides/authentication-and-dcr.md).
