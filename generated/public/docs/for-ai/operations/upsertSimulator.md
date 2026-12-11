# upsertSimulator

POST `/endpoint-simulators`

Create or update a simulator

Creates a new endpoint simulator or updates an existing one. When an `id` is provided in the request body, the simulator with that ID is updated. When no `id` is provided, a new simulator is created along with its associated endpoint, auth link, and route.
Requires a signed user/session or the existing authenticated client flow. The anonymous DCR delegated device profile cannot invoke this operation.

## Authorization

```yaml
path: /endpoint-simulators
runtimePath: /endpoint-simulators
method: POST
operationId: upsertSimulator
security:
  - bearerAuth: []
delegated: false
resourcePermissionRequired: true
```

## Complete operation contract

```yaml
path: /endpoint-simulators
post:
  operationId: upsertSimulator
  parameters:
    - $ref: /docs/references/parameters/IdempotencyKey.json
    - $ref: /docs/references/parameters/ConditionalIfMatch.json
  tags:
    - Endpoint Simulators
  summary: Create or update a simulator
  description: >-
    Creates a new endpoint simulator or updates an existing one. When an `id` is provided in the
    request body, the simulator with that ID is updated. When no `id` is provided, a new simulator
    is created along with its associated endpoint, auth link, and route.

    Requires a signed user/session or the existing authenticated client flow. The anonymous DCR
    delegated device profile cannot invoke this operation.
  security:
    - bearerAuth: []
  requestBody:
    required: true
    content:
      application/json:
        schema:
          $ref: /docs/references/schemas/UpsertSimulatorRequest.json
        example:
          name:
            type: PLAIN
            value: Demo front door
          device_type: CAMERA
          configuration:
            eventProfile: DOORBELL
  responses:
    '200':
      description: Simulator stored successfully. The response is retained for replay for 24 hours.
      headers:
        ETag:
          $ref: /docs/references/headers/ETag.json
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Simulator.json
          example:
            id: port1/principals/example/endpoint-simulators/front-door
            etag: '"3"'
            name:
              type: PLAIN
              value: Front door camera
            device_type: CAMERA
            configuration:
              eventProfile: DOORBELL
            associatedEndpointId: port1/principals/example/endpoints/front-door
            associatedAuthLinkId: __none__
            associatedRouteId: port1/principals/example/routes/front-door
            created_at: '2026-10-27T09:00:00Z'
            updated_at: '2026-10-27T09:05:00Z'
    '400':
      description: Invalid request payload
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            code: IDEMPOTENCY_KEY_REQUIRED
            family: BAD_REQUEST
            message: Send an Idempotency-Key for this write and reuse it when retrying the same request.
    '401':
      description: Unauthorized - invalid or missing authentication token
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            code: UNAUTHORIZED
            family: UNAUTHORIZED
            message: Authenticate before reading or changing this resource.
    '403':
      description: Forbidden - insufficient permissions
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            code: FORBIDDEN
            family: FORBIDDEN
            message: This caller cannot manage the resource. Use an account with the required permission.
    '404':
      description: The named simulator does not exist.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            code: NOT_FOUND
            family: NOT_FOUND
            message: The resource does not exist. Read the collection and use an existing resource ID.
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
    '412':
      description: Stale If-Match.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            code: PRECONDITION_FAILED
            family: PRECONDITION_FAILED
            message: The resource has changed. Read it again and send its current etag in If-Match.
    '415':
      description: Unsupported request media type.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            code: UNSUPPORTED_MEDIA_TYPE
            family: UNSUPPORTED_MEDIA_TYPE
            message: Send the writable document with Content-Type application/json.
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
    '428':
      description: Missing If-Match on replace.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            code: PRECONDITION_REQUIRED
            family: PRECONDITION_REQUIRED
            message: >-
              Read the resource and send its current etag in If-Match before replacing or deleting
              it.
    '500':
      description: Internal server error
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            code: INTERNAL
            family: INTERNAL_SERVER_ERROR
            message: The resource could not be processed. Retry the same key and payload.
  x-portos-delegated: false
  x-portos-resource-permission: true
```

## Linked components

- [ETag.json](/docs/references/headers/ETag.json)
- [ConditionalIfMatch.json](/docs/references/parameters/ConditionalIfMatch.json)
- [IdempotencyKey.json](/docs/references/parameters/IdempotencyKey.json)
- [Error.json](/docs/references/schemas/Error.json)
- [Simulator.json](/docs/references/schemas/Simulator.json)
- [UpsertSimulatorRequest.json](/docs/references/schemas/UpsertSimulatorRequest.json)

Follow only the linked components needed for this operation. [Schema directory](/docs/for-ai/schemas.md). [Auth guide](/docs/for-ai/guides/authentication-and-dcr.md).
