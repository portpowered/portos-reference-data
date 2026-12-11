# deleteGroupRoute

DELETE `/{namespace}/{principalType}/{principalId}/group-routes/{groupId}`

Delete a group route

Deletes an existing group route and its graph/state references atomically. Requires If-Match and Idempotency-Key; identical retries replay for 24 hours. DELETE has no request body.

## Authorization

```yaml
path: /{namespace}/{principalType}/{principalId}/group-routes/{groupId}
runtimePath: /{namespace}/{principalType}/{principalId}/group-routes/{groupId}
method: DELETE
operationId: deleteGroupRoute
security:
  - oauth2:
      - group:manage
  - bearerAuth: []
delegated: true
resourcePermissionRequired: true
```

## Complete operation contract

```yaml
path: /{namespace}/{principalType}/{principalId}/group-routes/{groupId}
delete:
  operationId: deleteGroupRoute
  tags:
    - Endpoint Group Routes
  summary: Delete a group route
  description: >-
    Deletes an existing group route and its graph/state references atomically. Requires If-Match and
    Idempotency-Key; identical retries replay for 24 hours. DELETE has no request body.
  security:
    - oauth2:
        - group:manage
    - bearerAuth: []
  parameters:
    - $ref: /docs/references/parameters/IfMatch.json
    - $ref: /docs/references/parameters/IdempotencyKey.json
    - name: namespace
      in: path
      required: true
      schema:
        type: string
      description: The namespace of the principal
    - name: principalType
      in: path
      required: true
      schema:
        type: string
      description: The type of principal
    - name: principalId
      in: path
      required: true
      schema:
        type: string
      description: The ID of the principal
    - name: groupId
      in: path
      required: true
      schema:
        type: string
      description: The ID of the group route to delete
  responses:
    '200':
      description: Group route deleted successfully
    '400':
      description: Invalid request payload
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            message: Invalid request payload
            code: BAD_REQUEST
            family: BAD_REQUEST
    '401':
      description: Unauthorized - invalid or missing authentication token
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            message: Authentication required
            code: UNAUTHORIZED
            family: UNAUTHORIZED
    '403':
      description: Forbidden - insufficient permissions
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            message: Insufficient permissions
            code: FORBIDDEN
            family: FORBIDDEN
    '404':
      description: Group route not found
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            message: Resource not found
            code: NOT_FOUND
            family: NOT_FOUND
    '409':
      description: The same idempotency key is in flight
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            code: IDEMPOTENCY_KEY_IN_FLIGHT
            family: CONFLICT
            message: >-
              A request with this Idempotency-Key is still being processed; retry after it
              completes.
    '412':
      description: If-Match does not match the stored route version
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            code: PRECONDITION_FAILED
            family: PRECONDITION_FAILED
            message: >-
              If-Match does not match the current resource; read it again and retry with its current
              etag.
    '422':
      description: The same key was used with a different request
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            code: IDEMPOTENCY_KEY_REUSED
            family: UNPROCESSABLE_ENTITY
            message: This Idempotency-Key was used with a different request; use a new key.
    '428':
      description: If-Match is required
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            code: PRECONDITION_REQUIRED
            family: PRECONDITION_REQUIRED
            message: If-Match is required; read the resource and send its current etag.
    '500':
      description: Internal server error
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            message: Internal server error
            code: INTERNAL
            family: INTERNAL_SERVER_ERROR
  x-portos-delegated: true
  x-portos-resource-permission: true
```

## Linked components

- [IdempotencyKey.json](/docs/references/parameters/IdempotencyKey.json)
- [IfMatch.json](/docs/references/parameters/IfMatch.json)
- [Error.json](/docs/references/schemas/Error.json)

Follow only the linked components needed for this operation. [Schema directory](/docs/for-ai/schemas.md). [Auth guide](/docs/for-ai/guides/authentication-and-dcr.md).
