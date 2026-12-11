# getEndpointGroupRoute

GET `/{namespace}/{principalType}/{principalId}/group-routes/{groupId}`

Get a group route

Reads the stored native route and its current strong etag.

## Authorization

```yaml
path: /{namespace}/{principalType}/{principalId}/group-routes/{groupId}
runtimePath: /{namespace}/{principalType}/{principalId}/group-routes/{groupId}
method: GET
operationId: getEndpointGroupRoute
security:
  - oauth2:
      - group:read
  - bearerAuth: []
delegated: true
resourcePermissionRequired: true
```

## Complete operation contract

```yaml
path: /{namespace}/{principalType}/{principalId}/group-routes/{groupId}
get:
  operationId: getEndpointGroupRoute
  tags:
    - Endpoint Group Routes
  summary: Get a group route
  description: Reads the stored native route and its current strong etag.
  security:
    - oauth2:
        - group:read
    - bearerAuth: []
  parameters:
    - name: namespace
      in: path
      required: true
      schema:
        type: string
      description: The namespace of the principal
    - name: principalType
      in: path
      required: true
      schema:
        type: string
      description: The type of principal
    - name: principalId
      in: path
      required: true
      schema:
        type: string
      description: The ID of the principal
    - name: groupId
      in: path
      required: true
      schema:
        type: string
      description: The ID of the group route to retrieve
  responses:
    '200':
      description: Group route retrieved
      headers:
        ETag:
          $ref: /docs/references/headers/ETag.json
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/EndpointGroupRoute.json
          example:
            id: port1/principals/user123/endpoint-group-routes/kitchen
            etag: '"3"'
            name: Kitchen
            associatedGroupId: port1/principals/user123/endpoint-groups/kitchen
            associatedPluginId: port1/systems/zero/plugins/lighting
            associatedPluginRouteId: native-kitchen
            associatedAuthLinkId: port1/principals/user123/auth-links/lighting
            ownerId: port1/principals/user123
            enablement: ENABLED
            memberPluginRouteIds:
              - native-lamp
            memberEndpointIds:
              - port1/principals/user123/endpoints/lamp
            interfaces: []
    '400':
      description: Invalid route ID
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            code: BAD_REQUEST
            family: BAD_REQUEST
            message: The group request is invalid; use a canonical resource ID and valid fields.
    '401':
      description: Authentication required
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            code: UNAUTHORIZED
            family: UNAUTHORIZED
            message: Authentication is required; supply a valid bearer token.
    '403':
      description: Insufficient permissions
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            code: FORBIDDEN
            family: FORBIDDEN
            message: The caller cannot read or manage this group resource; ask its owner for access.
    '404':
      description: Group route not found
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            code: NOT_FOUND
            family: NOT_FOUND
            message: The requested group resource does not exist; list resources to find its current ID.
    '500':
      description: Internal server error
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            code: INTERNAL
            family: INTERNAL_SERVER_ERROR
            message: The group resource could not be read; retry or report the request ID.
  x-portos-delegated: true
  x-portos-resource-permission: true
```

## Linked components

- [ETag.json](/docs/references/headers/ETag.json)
- [EndpointGroupRoute.json](/docs/references/schemas/EndpointGroupRoute.json)
- [Error.json](/docs/references/schemas/Error.json)

Follow only the linked components needed for this operation. [Schema directory](/docs/for-ai/schemas.md). [Auth guide](/docs/for-ai/guides/authentication-and-dcr.md).
