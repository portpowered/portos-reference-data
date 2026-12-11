# upsertAccessControlRule

POST `/access-control-rules`

Upsert Access Control Rule

Upsert Access Control Rule


Requires a signed user/session or the existing authenticated client flow. The anonymous DCR delegated device profile cannot invoke this operation.

## Authorization

```yaml
path: /access-control-rules
runtimePath: /access-control-rules
method: POST
operationId: upsertAccessControlRule
security:
  - oauth2: []
  - bearerAuth: []
delegated: false
resourcePermissionRequired: true
```

## Complete operation contract

```yaml
path: /access-control-rules
post:
  tags:
    - Access control
  operationId: upsertAccessControlRule
  description: >-
    Upsert Access Control Rule



    Requires a signed user/session or the existing authenticated client flow. The anonymous DCR
    delegated device profile cannot invoke this operation.
  parameters:
    - $ref: /docs/references/parameters/IdempotencyKey.json
    - $ref: /docs/references/parameters/ConditionalIfMatch.json
  requestBody:
    required: true
    content:
      application/json:
        schema:
          $ref: /docs/references/schemas/UpsertAccessControlRuleRequest.json
        example:
          operation: port1/systems/zero/operations/endpoint-read
          resource: port1/principals/alice/endpoints/thermostat-zero
          identity: port1/principals/bob
          effect: ALLOW
  responses:
    '200':
      description: Access control rule upserted successfully
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/AccessControlRule.json
          example:
            id: port1/principals/alice/access-control-rules/read-lamp
            etag: '"2"'
            owner: port1/principals/alice
            operation: port1/systems/zero/operations/endpoint-read
            resource: port1/principals/alice/endpoints/lamp
            identity: port1/principals/bob
            effect: ALLOW
            conditions: []
      headers:
        ETag:
          $ref: /docs/references/headers/ETag.json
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
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            message: Internal server error
            code: INTERNAL
            family: INTERNAL_SERVER_ERROR
  x-portos-delegated: false
  x-portos-resource-permission: true
  security:
    - oauth2: []
    - bearerAuth: []
  summary: Upsert Access Control Rule
```

## Linked components

- [ETag.json](/docs/references/headers/ETag.json)
- [ConditionalIfMatch.json](/docs/references/parameters/ConditionalIfMatch.json)
- [IdempotencyKey.json](/docs/references/parameters/IdempotencyKey.json)
- [AccessControlRule.json](/docs/references/schemas/AccessControlRule.json)
- [Error.json](/docs/references/schemas/Error.json)
- [UpsertAccessControlRuleRequest.json](/docs/references/schemas/UpsertAccessControlRuleRequest.json)

Follow only the linked components needed for this operation. [Schema directory](/docs/for-ai/schemas.md). [Auth guide](/docs/for-ai/guides/authentication-and-dcr.md).
