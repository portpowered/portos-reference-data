# listSimulators

GET `/endpoint-simulators`

List all simulators

Lists endpoint simulators for the authenticated user. Supports pagination via `maxResults` and `nextToken` query parameters. When `owner` is not specified, defaults to the authenticated caller.
Requires a signed user/session or the existing authenticated client flow. The anonymous DCR delegated device profile cannot invoke this operation.

## Authorization

```yaml
path: /endpoint-simulators
runtimePath: /endpoint-simulators
method: GET
operationId: listSimulators
security:
  - bearerAuth: []
delegated: false
resourcePermissionRequired: true
```

## Complete operation contract

```yaml
path: /endpoint-simulators
get:
  operationId: listSimulators
  tags:
    - Endpoint Simulators
  summary: List all simulators
  description: >-
    Lists endpoint simulators for the authenticated user. Supports pagination via `maxResults` and
    `nextToken` query parameters. When `owner` is not specified, defaults to the authenticated
    caller.

    Requires a signed user/session or the existing authenticated client flow. The anonymous DCR
    delegated device profile cannot invoke this operation.
  security:
    - bearerAuth: []
  parameters:
    - $ref: /docs/references/parameters/OwnerQuery.json
    - name: maxResults
      in: query
      description: The maximum number of results to return
      required: false
      schema:
        type: integer
        minimum: 1
        maximum: 100
      examples:
        max-results:
          value: 10
    - $ref: /docs/references/parameters/NextTokenQuery.json
    - $ref: /docs/references/parameters/ExpandQuery.json
  responses:
    '200':
      description: Simulators retrieved successfully
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/SimulatorQueryResponse.json
          example:
            results: []
            paginationContext:
              nextToken: abc123
    '400':
      description: Invalid request parameters
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            code: BAD_REQUEST
            family: BAD_REQUEST
            message: Use a valid resource identifier and pagination parameters, then retry the read.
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

- [ExpandQuery.json](/docs/references/parameters/ExpandQuery.json)
- [NextTokenQuery.json](/docs/references/parameters/NextTokenQuery.json)
- [OwnerQuery.json](/docs/references/parameters/OwnerQuery.json)
- [Error.json](/docs/references/schemas/Error.json)
- [SimulatorQueryResponse.json](/docs/references/schemas/SimulatorQueryResponse.json)

Follow only the linked components needed for this operation. [Schema directory](/docs/for-ai/schemas.md). [Auth guide](/docs/for-ai/guides/authentication-and-dcr.md).
