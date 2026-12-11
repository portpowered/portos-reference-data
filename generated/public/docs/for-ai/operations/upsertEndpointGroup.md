# upsertEndpointGroup

POST `/endpoint-groups`

Upsert Endpoint Group

Updates or creates an endpoint group.

For example:
1. Update the name of a group.
2. Change the members of a group.
3. Split or merge multiple groups.

An operation that updates or creates an endpoint group also tries to update the underlying plugin's data, such as
Philips Hue or Roborock groups. If you update the group on the Port OS side, Port OS tries its best to sync that
data to Philips Hue or Roborock.

## Authorization

```yaml
path: /endpoint-groups
runtimePath: /endpoint-groups
method: POST
operationId: upsertEndpointGroup
security:
  - oauth2:
      - group:manage
  - bearerAuth: []
delegated: true
resourcePermissionRequired: true
```

## Complete operation contract

```yaml
path: /endpoint-groups
post:
  operationId: upsertEndpointGroup
  tags:
    - Endpoint Groups
  summary: Upsert Endpoint Group
  description: >-
    Updates or creates an endpoint group.


    For example:

    1. Update the name of a group.

    2. Change the members of a group.

    3. Split or merge multiple groups.


    An operation that updates or creates an endpoint group also tries to update the underlying
    plugin's data, such as

    Philips Hue or Roborock groups. If you update the group on the Port OS side, Port OS tries its
    best to sync that

    data to Philips Hue or Roborock.
  security:
    - oauth2:
        - group:manage
    - bearerAuth: []
  parameters:
    - $ref: /docs/references/parameters/IdempotencyKey.json
    - $ref: /docs/references/parameters/ConditionalIfMatch.json
  requestBody:
    required: true
    content:
      application/json:
        schema:
          $ref: /docs/references/schemas/UpsertEndpointGroupRequest.json
        example:
          item:
            name:
              type: PLAIN
              value: My Resource
            memberEndpointIds: []
            enablement: ENABLED
  responses:
    '200':
      description: Endpoint group created successfully
      headers:
        ETag:
          $ref: /docs/references/headers/ETag.json
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/UpsertEndpointGroupResponse.json
          example:
            item:
              id: port1/principals/user123/endpoint-groups/abc-123
              name:
                type: PLAIN
                value: My Resource
              ownerId: port1/principals/user123
              etag: '"1"'
              memberEndpointIds: []
              interfaces: []
              enablement: ENABLED
            status: APPLIED
            providerDispatches: []
            errors: []
    '400':
      description: Bad request - invalid request payload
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
      description: Named group does not exist
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            code: NOT_FOUND
            family: NOT_FOUND
            message: The requested group resource does not exist; list resources to find its current ID.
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
      description: The group version does not match If-Match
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
      description: The same idempotency key was used with another payload
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            code: IDEMPOTENCY_KEY_REUSED
            family: UNPROCESSABLE_ENTITY
            message: This Idempotency-Key was used with a different request; use a new key.
    '428':
      description: If-Match is required for replacement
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

- [ETag.json](/docs/references/headers/ETag.json)
- [ConditionalIfMatch.json](/docs/references/parameters/ConditionalIfMatch.json)
- [IdempotencyKey.json](/docs/references/parameters/IdempotencyKey.json)
- [Error.json](/docs/references/schemas/Error.json)
- [UpsertEndpointGroupRequest.json](/docs/references/schemas/UpsertEndpointGroupRequest.json)
- [UpsertEndpointGroupResponse.json](/docs/references/schemas/UpsertEndpointGroupResponse.json)

Follow only the linked components needed for this operation. [Schema directory](/docs/for-ai/schemas.md). [Auth guide](/docs/for-ai/guides/authentication-and-dcr.md).
