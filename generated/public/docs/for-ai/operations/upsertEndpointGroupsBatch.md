# upsertEndpointGroupsBatch

POST `/endpoint-groups-manage`

Manage Endpoint Groups

Evaluates at most 20 group operations with shared starting etags. Contradictory batch intent returns 400 before provider dispatch; operation order does not make incompatible edits valid. BEST_EFFORT is the default for create, delete, add, remove, move and rename. Merge and both enablement operations accept only PORTOS_ONLY. Declared providers are called before one transaction reconciles replies and saves permitted customer intent with final group etags.
Item outcomes use HTTP 200 and requestId correlation. PARTIALLY_SUCCEEDED is saved with local fallback; FAILED can retain received provider truth and attempted dispatch outcomes while rejecting customer intent. Idempotency-Key is required unless validateOnly is true, and terminal responses after provider attempts replay for 24 hours without resending messages.

## Authorization

```yaml
path: /endpoint-groups-manage
runtimePath: /endpoint-groups-manage
method: POST
operationId: upsertEndpointGroupsBatch
security:
  - oauth2:
      - group:manage
  - bearerAuth: []
delegated: true
resourcePermissionRequired: true
```

## Complete operation contract

```yaml
path: /endpoint-groups-manage
post:
  operationId: upsertEndpointGroupsBatch
  tags:
    - Endpoint Groups
  summary: Manage Endpoint Groups
  description: >-
    Evaluates at most 20 group operations with shared starting etags. Contradictory batch intent
    returns 400 before provider dispatch; operation order does not make incompatible edits valid.
    BEST_EFFORT is the default for create, delete, add, remove, move and rename. Merge and both
    enablement operations accept only PORTOS_ONLY. Declared providers are called before one
    transaction reconciles replies and saves permitted customer intent with final group etags.

    Item outcomes use HTTP 200 and requestId correlation. PARTIALLY_SUCCEEDED is saved with local
    fallback; FAILED can retain received provider truth and attempted dispatch outcomes while
    rejecting customer intent. Idempotency-Key is required unless validateOnly is true, and terminal
    responses after provider attempts replay for 24 hours without resending messages.
  security:
    - oauth2:
        - group:manage
    - bearerAuth: []
  parameters:
    - $ref: /docs/references/parameters/ConditionalIdempotencyKey.json
  requestBody:
    required: true
    content:
      application/json:
        schema:
          $ref: /docs/references/schemas/EndpointGroupsManageRequest.json
        example:
          validateOnly: false
          operations:
            - requestId: merge-kitchen
              operation: MERGE_INTO
              sources:
                - groupId: port1/principals/user123/endpoint-groups/roborock-kitchen
                  etag: '"4"'
                - groupId: port1/principals/user123/endpoint-groups/lighting-kitchen
                  etag: '"2"'
              target:
                groupId: port1/principals/user123/endpoint-groups/kitchen
                etag: '"8"'
  responses:
    '200':
      description: >
        Batch evaluated. COMMITTED and PARTIALLY_SUCCEEDED save customer changes; FAILED rejects
        customer intent but retains valid provider truth and the failed receipt after provider
        attempts. Inspect operation status and providerDispatches, including on HTTP 200.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/EndpointGroupsManageResponse.json
          example:
            status: COMMITTED
            results:
              - requestId: merge-kitchen
                operation: MERGE_INTO
                status: APPLIED
                providerDispatches: []
                target:
                  groupId: port1/principals/user123/endpoint-groups/kitchen
                  etag: '"9"'
                redirects:
                  - from: port1/principals/user123/endpoint-groups/roborock-kitchen
                    to: port1/principals/user123/endpoint-groups/kitchen
                  - from: port1/principals/user123/endpoint-groups/lighting-kitchen
                    to: port1/principals/user123/endpoint-groups/kitchen
            errors: []
    '400':
      description: >-
        Malformed request, unknown operation, duplicate `requestId`, or missing
        (`IDEMPOTENCY_KEY_REQUIRED`) or over-long (`IDEMPOTENCY_KEY_INVALID`) `Idempotency-Key` for
        a mutation. validateOnly requests neither require nor consume a key.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            message: Idempotency-Key header is required; resend the request with a unique key
            code: IDEMPOTENCY_KEY_REQUIRED
            family: REQUEST_INVALID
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
      description: Forbidden - token lacks the group:manage scope
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            message: Insufficient permissions
            code: FORBIDDEN
            family: FORBIDDEN
    '409':
      description: A request with the same `Idempotency-Key` is still in flight
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            message: A request with this Idempotency-Key is still being processed; retry after it completes
            code: IDEMPOTENCY_KEY_IN_FLIGHT
            family: CONFLICT
    '422':
      description: The `Idempotency-Key` was already used with a different payload
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            message: This Idempotency-Key was used with a different request body; use a new key
            code: IDEMPOTENCY_KEY_REUSED
            family: UNPROCESSABLE_ENTITY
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

- [ConditionalIdempotencyKey.json](/docs/references/parameters/ConditionalIdempotencyKey.json)
- [EndpointGroupsManageRequest.json](/docs/references/schemas/EndpointGroupsManageRequest.json)
- [EndpointGroupsManageResponse.json](/docs/references/schemas/EndpointGroupsManageResponse.json)
- [Error.json](/docs/references/schemas/Error.json)

Follow only the linked components needed for this operation. [Schema directory](/docs/for-ai/schemas.md). [Auth guide](/docs/for-ai/guides/authentication-and-dcr.md).
