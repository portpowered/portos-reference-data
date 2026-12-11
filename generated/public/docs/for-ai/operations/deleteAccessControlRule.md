# deleteAccessControlRule

DELETE `/{namespace}/{principalType}/{principalId}/access-control-rules/{ruleId}`

Delete Access Control Rule

Delete an access control rule.


Requires a signed user/session or the existing authenticated client flow. The anonymous DCR delegated device profile cannot invoke this operation.

## Authorization

```yaml
path: /{namespace}/{principalType}/{principalId}/access-control-rules/{ruleId}
runtimePath: /{namespace}/{principalType}/{principalId}/access-control-rules/{ruleId}
method: DELETE
operationId: deleteAccessControlRule
security:
  - oauth2: []
  - bearerAuth: []
delegated: false
resourcePermissionRequired: true
```

## Complete operation contract

```yaml
path: /{namespace}/{principalType}/{principalId}/access-control-rules/{ruleId}
delete:
  tags:
    - Access control
  operationId: deleteAccessControlRule
  description: >-
    Delete an access control rule.



    Requires a signed user/session or the existing authenticated client flow. The anonymous DCR
    delegated device profile cannot invoke this operation.
  parameters:
    - name: namespace
      required: true
      in: path
      schema:
        type: string
      description: The namespace of the principal
    - name: principalType
      required: true
      in: path
      schema:
        type: string
      description: The type of principal
    - name: principalId
      required: true
      in: path
      schema:
        type: string
      description: The ID of the principal
    - name: ruleId
      required: true
      in: path
      schema:
        type: string
      description: The ID of the access control rule to delete
    - name: reason
      required: false
      in: query
      schema:
        type: string
        maxLength: 500
      description: Optional operator-supplied reason recorded in the audit log for this deletion.
    - $ref: /docs/references/parameters/IdempotencyKey.json
    - $ref: /docs/references/parameters/IfMatch.json
  responses:
    '200':
      description: Access control rule deleted successfully
    '400':
      description: Invalid request payload
    '401':
      description: Authentication is required
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: UNAUTHORIZED
            code: UNAUTHORIZED
            message: Authenticate before reading or changing this resource.
    '403':
      description: The caller may not perform this action
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: FORBIDDEN
            code: FORBIDDEN
            message: The caller may not perform this operation on this resource.
    '404':
      description: The named resource does not exist
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: NOT_FOUND
            code: NOT_FOUND
            message: The requested resource does not exist.
    '409':
      description: A request with this idempotency key is in flight
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: CONFLICT
            code: IDEMPOTENCY_KEY_IN_FLIGHT
            message: This request is in flight; retry the same key and payload later.
    '412':
      description: The If-Match etag does not match the current access control rule; re-read the rule and retry
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            message: access control rule changed since it was read; re-read it and retry
            code: PRECONDITION_FAILED
            family: PRECONDITION_FAILED
    '422':
      description: The idempotency key was already used with another payload
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: UNPROCESSABLE_ENTITY
            code: IDEMPOTENCY_KEY_REUSED
            message: Use a new key for different request intent.
    '428':
      description: If-Match is required for a replacement or deletion
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: PRECONDITION_REQUIRED
            code: PRECONDITION_REQUIRED
            message: Read the resource and send its current strong If-Match etag.
    '500':
      description: Internal server error
  x-portos-delegated: false
  x-portos-resource-permission: true
  security:
    - oauth2: []
    - bearerAuth: []
  summary: Delete Access Control Rule
```

## Linked components

- [IdempotencyKey.json](/docs/references/parameters/IdempotencyKey.json)
- [IfMatch.json](/docs/references/parameters/IfMatch.json)
- [Error.json](/docs/references/schemas/Error.json)

Follow only the linked components needed for this operation. [Schema directory](/docs/for-ai/schemas.md). [Auth guide](/docs/for-ai/guides/authentication-and-dcr.md).
