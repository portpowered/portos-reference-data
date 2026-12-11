# upsertAuthLink

POST `/auth-links`

Upsert Auth Link

Creates or fully replaces an auth link. An omitted id creates a server-assigned resource; an id must name an existing link and requires If-Match. Credentials are write-only and commit with the link. Idempotent responses are retained for 24 hours.

Requires a signed user/session or the existing authenticated client flow. The anonymous DCR delegated device profile cannot invoke this operation.

## Authorization

```yaml
path: /auth-links
runtimePath: /auth-links
method: POST
operationId: upsertAuthLink
security:
  - oauth2: []
  - bearerAuth: []
delegated: false
resourcePermissionRequired: true
```

## Complete operation contract

```yaml
path: /auth-links
post:
  operationId: upsertAuthLink
  tags:
    - Auth Links
  description: >-
    Creates or fully replaces an auth link. An omitted id creates a server-assigned resource; an id
    must name an existing link and requires If-Match. Credentials are write-only and commit with the
    link. Idempotent responses are retained for 24 hours.


    Requires a signed user/session or the existing authenticated client flow. The anonymous DCR
    delegated device profile cannot invoke this operation.
  parameters:
    - $ref: /docs/references/parameters/IdempotencyKey.json
    - $ref: /docs/references/parameters/ConditionalIfMatch.json
  requestBody:
    required: true
    content:
      application/json:
        schema:
          $ref: /docs/references/schemas/UpsertAuthLinkRequest.json
        example:
          authLink:
            associatedPrincipalId: port1/principals/example
            associatedPluginId: port1/systems/zero/plugins/example
            associatedSecrets:
              - id: port1/principals/example/secrets/plugin-credential
                role: PROVIDER_TOKEN
  responses:
    '200':
      description: Stored auth link, including its new strong etag.
      headers:
        ETag:
          $ref: /docs/references/headers/ETag.json
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/AuthLink.json
          example:
            id: port1/principals/user123/auth-links/abc-123
            etag: '"1"'
    '400':
      description: Invalid request payload
    '404':
      description: The supplied ID does not exist.
    '409':
      description: An identical key is in flight.
    '412':
      description: The resource changed since If-Match.
    '422':
      description: The key was used for a different payload.
    '428':
      description: Replacement requires If-Match.
    '500':
      description: Internal server error
  x-portos-delegated: false
  x-portos-resource-permission: true
  security:
    - oauth2: []
    - bearerAuth: []
  summary: Upsert Auth Link
```

## Linked components

- [ETag.json](/docs/references/headers/ETag.json)
- [ConditionalIfMatch.json](/docs/references/parameters/ConditionalIfMatch.json)
- [IdempotencyKey.json](/docs/references/parameters/IdempotencyKey.json)
- [AuthLink.json](/docs/references/schemas/AuthLink.json)
- [UpsertAuthLinkRequest.json](/docs/references/schemas/UpsertAuthLinkRequest.json)

Follow only the linked components needed for this operation. [Schema directory](/docs/for-ai/schemas.md). [Auth guide](/docs/for-ai/guides/authentication-and-dcr.md).
