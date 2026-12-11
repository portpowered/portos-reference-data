# getEndpoint

GET `/endpoints/{id}`

Get Endpoint

Read one authorized endpoint with its persisted writable-document etag and current effective metadata.

## Authorization

```yaml
path: /endpoints/{id}
runtimePath: /endpoints/{id}
method: GET
operationId: getEndpoint
security:
  - oauth2:
      - endpoint:read
  - bearerAuth: []
delegated: true
resourcePermissionRequired: true
```

## Complete operation contract

```yaml
path: /endpoints/{id}
parameters:
  - name: id
    in: path
    required: true
    description: URL-encoded complete endpoint identifier.
    schema:
      type: string
get:
  operationId: getEndpoint
  summary: Get Endpoint
  tags:
    - Endpoints
  security:
    - oauth2:
        - endpoint:read
    - bearerAuth: []
  x-portos-delegated: true
  x-portos-resource-permission: true
  responses:
    '200':
      description: Endpoint retrieved.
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
    '404':
      description: Endpoint not found.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            code: NOT_FOUND
            family: NOT_FOUND
            message: The resource does not exist. Read the collection and use an existing resource ID.
  description: >-
    Read one authorized endpoint with its persisted writable-document etag and current effective
    metadata.
```

## Linked components

- [ETag.json](/docs/references/headers/ETag.json)
- [Endpoint.json](/docs/references/schemas/Endpoint.json)
- [Error.json](/docs/references/schemas/Error.json)

Follow only the linked components needed for this operation. [Schema directory](/docs/for-ai/schemas.md). [Auth guide](/docs/for-ai/guides/authentication-and-dcr.md).
