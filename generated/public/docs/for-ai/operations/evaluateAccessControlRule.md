# evaluateAccessControlRule

POST `/access-control-rules/evaluate`

Evaluate Access Control Rule

Evaluate an access control rule.


Requires a signed user/session or the existing authenticated client flow. The anonymous DCR delegated device profile cannot invoke this operation.

## Authorization

```yaml
path: /access-control-rules/evaluate
runtimePath: /access-control-rules/evaluate
method: POST
operationId: evaluateAccessControlRule
security:
  - oauth2: []
  - bearerAuth: []
delegated: false
resourcePermissionRequired: true
```

## Complete operation contract

```yaml
path: /access-control-rules/evaluate
post:
  tags:
    - Access control
  operationId: evaluateAccessControlRule
  description: >-
    Evaluate an access control rule.



    Requires a signed user/session or the existing authenticated client flow. The anonymous DCR
    delegated device profile cannot invoke this operation.
  requestBody:
    required: true
    content:
      application/json:
        schema:
          $ref: /docs/references/schemas/EvaluateAccessControlRuleRequest.json
        example:
          operation: port1/systems/zero/operations/endpoint-read
          requesterContext:
            requesterId: port1/principals/bob
          resourceContext:
            resourceId: port1/principals/alice/endpoints/thermostat-zero
          entities: []
  responses:
    '200':
      description: Access control rule evaluated successfully
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/EvaluateAccessControlRuleResponse.json
          example:
            result: ALLOW
    '400':
      description: Invalid request payload
    '500':
      description: Internal server error
  x-portos-delegated: false
  x-portos-resource-permission: true
  security:
    - oauth2: []
    - bearerAuth: []
  summary: Evaluate Access Control Rule
```

## Linked components

- [EvaluateAccessControlRuleRequest.json](/docs/references/schemas/EvaluateAccessControlRuleRequest.json)
- [EvaluateAccessControlRuleResponse.json](/docs/references/schemas/EvaluateAccessControlRuleResponse.json)

Follow only the linked components needed for this operation. [Schema directory](/docs/for-ai/schemas.md). [Auth guide](/docs/for-ai/guides/authentication-and-dcr.md).
