# upsertEndpointsBatch

POST `/endpoints-manage`

Manage Endpoints

Atomically merges endpoints and their references. Every operation names the source and target starting etags. All operations use the versions at the start of the batch; each affected endpoint advances once at commit. If any operation fails, all operations roll back. Responses are retained for 24 hours.

## Authorization

```yaml
path: /endpoints-manage
runtimePath: /endpoints-manage
method: POST
operationId: upsertEndpointsBatch
security:
  - oauth2:
      - endpoint:write
  - bearerAuth: []
delegated: true
resourcePermissionRequired: true
```

## Complete operation contract

```yaml
path: /endpoints-manage
post:
  operationId: upsertEndpointsBatch
  summary: Manage Endpoints
  tags:
    - Endpoints
  description: >-
    Atomically merges endpoints and their references. Every operation names the source and target
    starting etags. All operations use the versions at the start of the batch; each affected
    endpoint advances once at commit. If any operation fails, all operations roll back. Responses
    are retained for 24 hours.
  security:
    - oauth2:
        - endpoint:write
    - bearerAuth: []
  x-portos-delegated: true
  x-portos-resource-permission: true
  parameters:
    - $ref: /docs/references/parameters/IdempotencyKey.json
  requestBody:
    required: true
    content:
      application/json:
        schema:
          $ref: /docs/references/schemas/EndpointsManageRequest.json
        example:
          operations:
            - requestId: merge-office
              merge:
                id: port1/principals/example/endpoints/duplicate-office
                etag: '"3"'
                targetId: port1/principals/example/endpoints/office-light
                targetEtag: '"5"'
  responses:
    '200':
      description: Per-operation results and errors. Any error means no changes committed.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/EndpointsManageResponse.json
          examples:
            committed:
              summary: Both starting versions matched and the references moved atomically
              value:
                status: COMMITTED
                results:
                  - requestId: merge-office
                    endpoint:
                      id: port1/principals/example/endpoints/office-light
                      etag: '"6"'
                      name:
                        type: PLAIN
                        value: Office light
                      type: LIGHT
                      interfaces: []
                      ownerId: port1/principals/example
                      enablement: ENABLED
                      attributes: []
                errors: []
            failed:
              summary: A stale source rolled back the entire batch
              value:
                status: FAILED
                results: []
                errors:
                  - requestId: merge-office
                    code: PRECONDITION_FAILED
                    family: PRECONDITION_FAILED
                    status: 412
                    message: >-
                      The source endpoint has changed. Read it again and retry with its current
                      etag.
                    resourceId: port1/principals/example/endpoints/duplicate-office
    '400':
      description: Invalid request or missing Idempotency-Key.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            code: IDEMPOTENCY_KEY_REQUIRED
            family: BAD_REQUEST
            message: Send an Idempotency-Key for this write and reuse it when retrying the same request.
    '409':
      description: Idempotency key in flight.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            code: IDEMPOTENCY_KEY_IN_FLIGHT
            family: CONFLICT
            message: The first request is still running. Retry the same key and payload after it finishes.
    '422':
      description: Idempotency key payload conflict.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            code: IDEMPOTENCY_KEY_REUSED
            family: UNPROCESSABLE_ENTITY
            message: This key was used for a different payload. Use a new key for the new logical request.
```

## Linked components

- [IdempotencyKey.json](/docs/references/parameters/IdempotencyKey.json)
- [EndpointsManageRequest.json](/docs/references/schemas/EndpointsManageRequest.json)
- [EndpointsManageResponse.json](/docs/references/schemas/EndpointsManageResponse.json)
- [Error.json](/docs/references/schemas/Error.json)

Follow only the linked components needed for this operation. [Schema directory](/docs/for-ai/schemas.md). [Auth guide](/docs/for-ai/guides/authentication-and-dcr.md).
