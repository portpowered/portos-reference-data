# deleteSubscription

DELETE `/{namespace}/{principalType}/{principalId}/subscriptions/{subscriptionId}`

Delete Subscription

Deletes an existing subscription with If-Match and Idempotency-Key. Committed responses replay for 24 hours before target lookup; first deletes of unknown ids return 404.


## Authorization

```yaml
path: /{namespace}/{principalType}/{principalId}/subscriptions/{subscriptionId}
runtimePath: /{namespace}/{principalType}/{principalId}/subscriptions/{subscriptionId}
method: DELETE
operationId: deleteSubscription
security:
  - oauth2:
      - subscription:write
  - bearerAuth: []
delegated: true
resourcePermissionRequired: true
```

## Complete operation contract

```yaml
path: /{namespace}/{principalType}/{principalId}/subscriptions/{subscriptionId}
delete:
  tags:
    - Subscriptions
  operationId: deleteSubscription
  description: >
    Deletes an existing subscription with If-Match and Idempotency-Key. Committed responses replay
    for 24 hours before target lookup; first deletes of unknown ids return 404.
  parameters:
    - $ref: /docs/references/parameters/IdempotencyKey.json
    - $ref: /docs/references/parameters/IfMatch.json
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
    - name: subscriptionId
      required: true
      in: path
      schema:
        type: string
      description: The ID of the subscription to delete
  responses:
    '200':
      description: Subscription deleted successfully
    '400':
      description: Invalid request or missing Idempotency-Key.
    '404':
      description: Subscription does not exist.
    '409':
      description: Request with this key is still in flight.
    '412':
      description: If-Match does not match the current version.
    '422':
      description: Idempotency-Key was used with a different payload.
    '428':
      description: If-Match is required.
    '500':
      description: Internal server error
  x-portos-delegated: true
  x-portos-resource-permission: true
  security:
    - oauth2:
        - subscription:write
    - bearerAuth: []
  summary: Delete Subscription
```

## Linked components

- [IdempotencyKey.json](/docs/references/parameters/IdempotencyKey.json)
- [IfMatch.json](/docs/references/parameters/IfMatch.json)

Follow only the linked components needed for this operation. [Schema directory](/docs/for-ai/schemas.md). [Auth guide](/docs/for-ai/guides/authentication-and-dcr.md).
