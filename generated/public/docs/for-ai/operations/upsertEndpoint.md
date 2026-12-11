# upsertEndpoint

POST `/endpoints`

Upsert Endpoint

Creates an endpoint when id is omitted, or fully replaces its writable document when id names an existing endpoint. Replacements require its current If-Match. Responses are retained for exact replay for 24 hours.

## Authorization

```yaml
path: /endpoints
runtimePath: /endpoints
method: POST
operationId: upsertEndpoint
security:
  - oauth2:
      - endpoint:write
  - bearerAuth: []
delegated: true
resourcePermissionRequired: true
```

## Complete operation contract

```yaml
path: /endpoints
post:
  operationId: upsertEndpoint
  tags:
    - Endpoints
  description: >-
    Creates an endpoint when id is omitted, or fully replaces its writable document when id names an
    existing endpoint. Replacements require its current If-Match. Responses are retained for exact
    replay for 24 hours.
  parameters:
    - $ref: /docs/references/parameters/IdempotencyKey.json
    - $ref: /docs/references/parameters/ConditionalIfMatch.json
  requestBody:
    required: true
    content:
      application/json:
        schema:
          $ref: /docs/references/schemas/UpsertEndpointRequest.json
        examples:
          create:
            summary: Create a server-identified endpoint
            value:
              name:
                type: PLAIN
                value: Office light
              type: LIGHT
              enablement: ENABLED
          replace:
            summary: Replace an existing writable document using If-Match
            value:
              id: port1/principals/example/endpoints/office-light
              name:
                type: PLAIN
                value: Office light
              type: LIGHT
              enablement: ENABLED
  responses:
    '200':
      description: Endpoint stored successfully.
      headers:
        ETag:
          $ref: /docs/references/headers/ETag.json
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Endpoint.json
          example:
            id: port1/principals/example/endpoints/office-light
            etag: '"5"'
            name:
              type: PLAIN
              value: Office light
            type: LIGHT
            interfaces: []
            ownerId: port1/principals/example
            enablement: ENABLED
            attributes: []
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
    '404':
      description: The endpoint ID does not exist.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            code: NOT_FOUND
            family: NOT_FOUND
            message: The resource does not exist. Read the collection and use an existing resource ID.
    '409':
      description: This idempotency key is in flight.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            code: IDEMPOTENCY_KEY_IN_FLIGHT
            family: CONFLICT
            message: The first request is still running. Retry the same key and payload after it finishes.
    '412':
      description: If-Match does not match the stored writable document.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            code: PRECONDITION_FAILED
            family: PRECONDITION_FAILED
            message: The resource has changed. Read it again and send its current etag in If-Match.
    '422':
      description: This idempotency key was used with a different payload.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            code: IDEMPOTENCY_KEY_REUSED
            family: UNPROCESSABLE_ENTITY
            message: This key was used for a different payload. Use a new key for the new logical request.
    '428':
      description: A replacement requires If-Match.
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
  x-portos-delegated: true
  x-portos-resource-permission: true
  security:
    - oauth2:
        - endpoint:write
    - bearerAuth: []
  summary: Upsert Endpoint
```

## Linked components

- [ETag.json](/docs/references/headers/ETag.json)
- [ConditionalIfMatch.json](/docs/references/parameters/ConditionalIfMatch.json)
- [IdempotencyKey.json](/docs/references/parameters/IdempotencyKey.json)
- [Endpoint.json](/docs/references/schemas/Endpoint.json)
- [Error.json](/docs/references/schemas/Error.json)
- [UpsertEndpointRequest.json](/docs/references/schemas/UpsertEndpointRequest.json)

Follow only the linked components needed for this operation. [Schema directory](/docs/for-ai/schemas.md). [Auth guide](/docs/for-ai/guides/authentication-and-dcr.md).
