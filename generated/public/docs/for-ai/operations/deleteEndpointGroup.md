# deleteEndpointGroup

DELETE `/{namespace}/{principalType}/{principalId}/endpoint-groups/{groupId}`

Delete an endpoint group

Delete a group with BEST_EFFORT provider synchronization by default. HTTP 200 is an evaluated
outcome; inspect status and errors. Failed provider attempts can return NOT_APPLIED while
retaining received provider truth. DELETE accepts no request body. A first delete of an unknown id
returns 404; retries of an accepted delete replay the saved response for 24 hours.


## Authorization

```yaml
path: /{namespace}/{principalType}/{principalId}/endpoint-groups/{groupId}
runtimePath: /{namespace}/{principalType}/{principalId}/endpoint-groups/{groupId}
method: DELETE
operationId: deleteEndpointGroup
security:
  - oauth2:
      - group:manage
  - bearerAuth: []
delegated: true
resourcePermissionRequired: true
```

## Complete operation contract

```yaml
path: /{namespace}/{principalType}/{principalId}/endpoint-groups/{groupId}
delete:
  tags:
    - Endpoint Groups
  operationId: deleteEndpointGroup
  summary: Delete an endpoint group
  description: >
    Delete a group with BEST_EFFORT provider synchronization by default. HTTP 200 is an evaluated

    outcome; inspect status and errors. Failed provider attempts can return NOT_APPLIED while

    retaining received provider truth. DELETE accepts no request body. A first delete of an unknown
    id

    returns 404; retries of an accepted delete replay the saved response for 24 hours.
  security:
    - oauth2:
        - group:manage
    - bearerAuth: []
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
    - name: groupId
      required: true
      in: path
      schema:
        type: string
      description: The ID of the endpoint group to delete
    - $ref: /docs/references/parameters/IfMatch.json
    - $ref: /docs/references/parameters/IdempotencyKey.json
    - $ref: /docs/references/parameters/ProviderSyncQuery.json
  responses:
    '200':
      description: Evaluated delete outcome; inspect status and errors even on HTTP 200.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/EndpointGroupMutationResponse.json
          example:
            status: APPLIED
            providerDispatches: []
            deletedGroupId: port1/principals/user123/endpoint-groups/kitchen
            errors: []
    '400':
      description: Invalid request payload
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
      description: Endpoint group not found
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            message: Resource not found
            code: NOT_FOUND
            family: NOT_FOUND
    '409':
      description: A request with the same Idempotency-Key is in flight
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
      description: The If-Match etag does not match the current group version; re-read the group and retry
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            message: group etag does not match; re-read the group and retry
            code: PRECONDITION_FAILED
            family: PRECONDITION_FAILED
    '422':
      description: The same Idempotency-Key was used with another payload
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            code: IDEMPOTENCY_KEY_REUSED
            family: UNPROCESSABLE_ENTITY
            message: This Idempotency-Key was used with a different request; use a new key.
    '428':
      description: The If-Match header is missing
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            message: If-Match header is required; send the group's etag
            code: PRECONDITION_REQUIRED
            family: PRECONDITION_REQUIRED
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

- [IdempotencyKey.json](/docs/references/parameters/IdempotencyKey.json)
- [IfMatch.json](/docs/references/parameters/IfMatch.json)
- [ProviderSyncQuery.json](/docs/references/parameters/ProviderSyncQuery.json)
- [EndpointGroupMutationResponse.json](/docs/references/schemas/EndpointGroupMutationResponse.json)
- [Error.json](/docs/references/schemas/Error.json)

Follow only the linked components needed for this operation. [Schema directory](/docs/for-ai/schemas.md). [Auth guide](/docs/for-ai/guides/authentication-and-dcr.md).
