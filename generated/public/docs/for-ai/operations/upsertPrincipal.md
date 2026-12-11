# upsertPrincipal

POST `/principals`

Upsert Principal

Creates a server-assigned principal or fully replaces the writable name of an existing principal. Omitted name clears it. Owner and identity-provider fields are server-owned.

Requires a signed user/session or the existing authenticated client flow. The anonymous DCR delegated device profile cannot invoke this operation.

## Authorization

```yaml
path: /principals
runtimePath: /principals
method: POST
operationId: upsertPrincipal
security:
  - oauth2: []
  - bearerAuth: []
delegated: false
resourcePermissionRequired: true
```

## Complete operation contract

```yaml
path: /principals
post:
  operationId: upsertPrincipal
  tags:
    - Principals
  description: >-
    Creates a server-assigned principal or fully replaces the writable name of an existing
    principal. Omitted name clears it. Owner and identity-provider fields are server-owned.


    Requires a signed user/session or the existing authenticated client flow. The anonymous DCR
    delegated device profile cannot invoke this operation.
  requestBody:
    required: true
    content:
      application/json:
        schema:
          $ref: /docs/references/schemas/UpsertPrincipalRequest.json
        examples:
          create:
            value:
              item:
                name: Living room display
          replace:
            summary: Replace the complete writable name using the observed If-Match
            value:
              item:
                id: port1/principals/7a5bb2d0-3725-4b6a-8ac2-cf92a79dce06
                name: Kitchen display
          clearName:
            summary: An omitted name clears it on replacement
            value:
              item:
                id: port1/principals/7a5bb2d0-3725-4b6a-8ac2-cf92a79dce06
  responses:
    '200':
      description: >-
        Stored resource returned; authorized retries replay the same committed response for 24
        hours.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/UpsertPrincipalResponse.json
          examples:
            created:
              value:
                result:
                  id: port1/principals/7a5bb2d0-3725-4b6a-8ac2-cf92a79dce06
                  ownerId: port1/principals/account-example
                  name: Living room display
                  etag: '"1"'
            replaced:
              value:
                result:
                  id: port1/principals/7a5bb2d0-3725-4b6a-8ac2-cf92a79dce06
                  ownerId: port1/principals/account-example
                  name: Kitchen display
                  etag: '"2"'
      headers:
        ETag:
          description: Strong entity tag matching the response body.
          schema:
            type: string
    '400':
      description: Invalid request or missing Idempotency-Key.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: REQUEST_INVALID
            code: IDEMPOTENCY_KEY_REQUIRED
            message: An Idempotency-Key is required; resend this intent with a unique key.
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
      description: Caller lacks resource permission.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: FORBIDDEN
            code: FORBIDDEN
            message: The caller cannot access this resource; use an authorized account.
    '404':
      description: The addressed resource does not exist.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: NOT_FOUND
            code: NOT_FOUND
            message: The addressed resource does not exist; verify its identifier.
    '409':
      description: The idempotency request is in flight.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: CONFLICT
            code: IDEMPOTENCY_KEY_IN_FLIGHT
            message: This request is still in progress; wait and retry with the same key and body.
    '412':
      description: The resource version changed.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: PRECONDITION_FAILED
            code: PRECONDITION_FAILED
            message: >-
              The resource version changed; read the current resource before replacing or deleting
              it.
    '422':
      description: The same key was used for a different request.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: UNPROCESSABLE_ENTITY
            code: IDEMPOTENCY_KEY_REUSED
            message: This key belongs to a different request; use a new key for a different intent.
    '428':
      description: If-Match is required for replacement or delete.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: PRECONDITION_REQUIRED
            code: PRECONDITION_REQUIRED
            message: If-Match is required; read the resource and send its observed strong etag.
    '500':
      description: The operation could not be committed.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: INTERNAL_SERVER_ERROR
            code: INTERNAL
            message: The operation could not be committed; retry the same request with its original key.
  x-portos-delegated: false
  x-portos-resource-permission: true
  security:
    - oauth2: []
    - bearerAuth: []
  summary: Upsert Principal
  parameters:
    - $ref: /docs/references/parameters/IdempotencyKey.json
    - $ref: /docs/references/parameters/ConditionalIfMatch.json
```

## Linked components

- [ConditionalIfMatch.json](/docs/references/parameters/ConditionalIfMatch.json)
- [IdempotencyKey.json](/docs/references/parameters/IdempotencyKey.json)
- [Error.json](/docs/references/schemas/Error.json)
- [UpsertPrincipalRequest.json](/docs/references/schemas/UpsertPrincipalRequest.json)
- [UpsertPrincipalResponse.json](/docs/references/schemas/UpsertPrincipalResponse.json)

Follow only the linked components needed for this operation. [Schema directory](/docs/for-ai/schemas.md). [Auth guide](/docs/for-ai/guides/authentication-and-dcr.md).
