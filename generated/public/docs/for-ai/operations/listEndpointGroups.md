# listEndpointGroups

GET `/endpoint-groups`

List endpoint groups

Lists the caller's enabled endpoint groups; `id` reads one. Unknown parameters get a 400. The MCP `group_query` tool reads through this.

## Authorization

```yaml
path: /endpoint-groups
runtimePath: /endpoint-groups
method: GET
operationId: listEndpointGroups
security:
  - oauth2:
      - group:read
  - bearerAuth: []
delegated: true
resourcePermissionRequired: true
```

## Complete operation contract

```yaml
path: /endpoint-groups
get:
  operationId: listEndpointGroups
  tags:
    - Endpoint Groups
  summary: List endpoint groups
  description: >-
    Lists the caller's enabled endpoint groups; `id` reads one. Unknown parameters get a 400. The
    MCP `group_query` tool reads through this.
  security:
    - oauth2:
        - group:read
    - bearerAuth: []
  parameters:
    - $ref: /docs/references/parameters/EnablementQuery.json
    - $ref: /docs/references/parameters/OwnerQuery.json
    - name: id
      in: query
      description: Exact group ID; overrides `owner` and `enablement`.
      required: false
      schema:
        type: string
    - $ref: /docs/references/parameters/NextTokenQuery.json
    - $ref: /docs/references/parameters/MaxResultsQuery.json
    - name: expand
      in: query
      description: >-
        Expansion tokens that request related or computed fields for each result. Use
        `interfaces.attributes` to populate each group's `attributes` array with the stored values
        of its group routes. Use `groupRoutes` to include native routes and stored Port OS
        membership intent.
      required: false
      schema:
        type: array
        items:
          type: string
      style: form
      explode: false
      examples:
        include-related:
          value:
            - metadata
        group-contributions:
          value:
            - groupRoutes
        group-route-state:
          value:
            - interfaces.attributes
    - name: forceDeviceAttributeQuery
      in: query
      description: >-
        Asks each provider for fresh values of the group routes before the response is returned.
        Only applied when `expand` includes `interfaces.attributes`. Absent, invalid or `false`
        values return the stored values.
      required: false
      schema:
        type: boolean
      examples:
        forced-deep-query:
          value: true
  responses:
    '200':
      description: Endpoint groups retrieved successfully
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/EnumerateEndpointGroupsResponse.json
          example:
            results:
              - id: port1/principals/user123/endpoint-groups/kitchen
                etag: '"4"'
                name:
                  type: PLAIN
                  value: Kitchen
                ownerId: port1/principals/user123
                memberEndpointIds:
                  - port1/principals/user123/endpoints/lamp
                interfaces: []
                enablement: ENABLED
            paginationContext: {}
    '400':
      description: Bad request - missing required parameters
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

- [EnablementQuery.json](/docs/references/parameters/EnablementQuery.json)
- [MaxResultsQuery.json](/docs/references/parameters/MaxResultsQuery.json)
- [NextTokenQuery.json](/docs/references/parameters/NextTokenQuery.json)
- [OwnerQuery.json](/docs/references/parameters/OwnerQuery.json)
- [EnumerateEndpointGroupsResponse.json](/docs/references/schemas/EnumerateEndpointGroupsResponse.json)
- [Error.json](/docs/references/schemas/Error.json)

Follow only the linked components needed for this operation. [Schema directory](/docs/for-ai/schemas.md). [Auth guide](/docs/for-ai/guides/authentication-and-dcr.md).
