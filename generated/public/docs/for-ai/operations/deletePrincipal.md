# deletePrincipal

DELETE `/principals/{principalId}`

Delete Principal

Deletes the observed principal version. First deletion of an unknown ID returns 404; an authorized retry replays its stored successful response.

## Authorization

```yaml
path: /principals/{principalId}
runtimePath: /principals/{principalId}
method: DELETE
operationId: deletePrincipal
security:
  - oauth2: []
  - bearerAuth: []
delegated: false
resourcePermissionRequired: true
```

## Complete operation contract

```yaml
path: /principals/{principalId}
delete:
  operationId: deletePrincipal
  summary: Delete Principal
  tags:
    - Principals
  description: >-
    Deletes the observed principal version. First deletion of an unknown ID returns 404; an
    authorized retry replays its stored successful response.
  parameters:
    - name: principalId
      in: path
      required: true
      description: Server-assigned principal identifier or its final ID segment.
      schema:
        type: string
    - $ref: /docs/references/parameters/IdempotencyKey.json
    - $ref: /docs/references/parameters/IfMatch.json
  responses:
    '200':
      description: >-
        Stored resource returned; authorized retries replay the same committed response for 24
        hours.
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
```

## Linked components

- [IdempotencyKey.json](/docs/references/parameters/IdempotencyKey.json)
- [IfMatch.json](/docs/references/parameters/IfMatch.json)
- [Error.json](/docs/references/schemas/Error.json)

Follow only the linked components needed for this operation. [Schema directory](/docs/for-ai/schemas.md). [Auth guide](/docs/for-ai/guides/authentication-and-dcr.md).
