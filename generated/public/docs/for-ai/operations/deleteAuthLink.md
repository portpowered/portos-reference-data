# deleteAuthLink

DELETE `/auth-links/{id}`

Delete an auth link

Deletes the link and derived routes atomically. The response is retained for 24 hours under the caller's key.

## Authorization

```yaml
path: /auth-links/{id}
runtimePath: /auth-links/{id}
method: DELETE
operationId: deleteAuthLink
security:
  - oauth2: []
  - bearerAuth: []
delegated: false
resourcePermissionRequired: true
```

## Complete operation contract

```yaml
path: /auth-links/{id}
parameters:
  - name: id
    in: path
    required: true
    description: Full auth link ID, URL encoded as one path segment.
    schema:
      type: string
delete:
  operationId: deleteAuthLink
  summary: Delete an auth link
  tags:
    - Auth Links
  description: >-
    Deletes the link and derived routes atomically. The response is retained for 24 hours under the
    caller's key.
  parameters:
    - $ref: /docs/references/parameters/IdempotencyKey.json
    - $ref: /docs/references/parameters/IfMatch.json
  x-portos-delegated: false
  x-portos-resource-permission: true
  security:
    - oauth2: []
    - bearerAuth: []
  responses:
    '200':
      description: Auth link deleted.
    '400':
      description: Missing or invalid Idempotency-Key or a DELETE body.
    '404':
      description: Auth link not found.
    '409':
      description: An identical key is in flight.
    '412':
      description: The resource changed since If-Match.
    '422':
      description: The key was used for a different payload.
    '428':
      description: If-Match is required.
```

## Linked components

- [IdempotencyKey.json](/docs/references/parameters/IdempotencyKey.json)
- [IfMatch.json](/docs/references/parameters/IfMatch.json)

Follow only the linked components needed for this operation. [Schema directory](/docs/for-ai/schemas.md). [Auth guide](/docs/for-ai/guides/authentication-and-dcr.md).
