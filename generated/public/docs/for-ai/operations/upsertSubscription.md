# upsertSubscription

POST `/subscriptions`

Upsert Subscription

Creates a subscription with a server-assigned ID when id is omitted, or fully replaces an existing subscription. Replacements require If-Match (428 when missing, 412 when stale); an unknown supplied id returns 404. Verified event monitoring identity is immutable: replace its full writable projection to edit the label. Idempotency-Key is mandatory. Committed responses are retained for 24 hours, scoped to principal and operation. The same key and payload replay the original response; differing payloads return 422 and an in-flight request returns 409.

## Authorization

```yaml
path: /subscriptions
runtimePath: /subscriptions
method: POST
operationId: upsertSubscription
security:
  - oauth2:
      - subscription:write
  - bearerAuth: []
delegated: true
resourcePermissionRequired: true
```

## Complete operation contract

```yaml
path: /subscriptions
post:
  tags:
    - Subscriptions
  operationId: upsertSubscription
  summary: Upsert Subscription
  description: >-
    Creates a subscription with a server-assigned ID when id is omitted, or fully replaces an
    existing subscription. Replacements require If-Match (428 when missing, 412 when stale); an
    unknown supplied id returns 404. Verified event monitoring identity is immutable: replace its
    full writable projection to edit the label. Idempotency-Key is mandatory. Committed responses
    are retained for 24 hours, scoped to principal and operation. The same key and payload replay
    the original response; differing payloads return 422 and an in-flight request returns 409.
  parameters:
    - $ref: /docs/references/parameters/IdempotencyKey.json
    - $ref: /docs/references/parameters/ConditionalIfMatch.json
  requestBody:
    required: true
    content:
      application/json:
        schema:
          $ref: /docs/references/schemas/UpsertSubscriptionRequest.json
        example:
          subscription:
            name:
              type: PLAIN
              value: Front door events
            query:
              match:
                key: endpoint.id
                value: port1/principals/example/endpoints/front-door
            target:
              type: ENDPOINT
              id: port1/principals/example/endpoints/listener
  responses:
    '200':
      description: Stored subscription including its new strong etag.
      headers:
        ETag:
          $ref: /docs/references/headers/ETag.json
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Subscription.json
          example:
            id: port1/principals/example/subscriptions/front-door-events
            etag: '"1"'
            owner: port1/principals/example
            name:
              type: PLAIN
              value: Front door events
            query:
              match:
                key: endpoint.id
                value: port1/principals/example/endpoints/front-door
            target:
              type: ENDPOINT
              id: port1/principals/example/endpoints/listener
    '400':
      description: Invalid writable payload or missing Idempotency-Key.
    '401':
      description: Authentication required.
    '403':
      description: Subscription or delivery authorization denied.
    '404':
      description: Supplied subscription id does not exist.
    '409':
      description: Immutable event identity change or request still in flight.
    '412':
      description: If-Match does not match the current version.
    '422':
      description: Idempotency-Key was already used with a different payload.
    '428':
      description: Replacement requires If-Match.
    '500':
      description: Internal server error.
  x-portos-delegated: true
  x-portos-resource-permission: true
  security:
    - oauth2:
        - subscription:write
    - bearerAuth: []
```

## Linked components

- [ETag.json](/docs/references/headers/ETag.json)
- [ConditionalIfMatch.json](/docs/references/parameters/ConditionalIfMatch.json)
- [IdempotencyKey.json](/docs/references/parameters/IdempotencyKey.json)
- [Subscription.json](/docs/references/schemas/Subscription.json)
- [UpsertSubscriptionRequest.json](/docs/references/schemas/UpsertSubscriptionRequest.json)

Follow only the linked components needed for this operation. [Schema directory](/docs/for-ai/schemas.md). [Auth guide](/docs/for-ai/guides/authentication-and-dcr.md).
