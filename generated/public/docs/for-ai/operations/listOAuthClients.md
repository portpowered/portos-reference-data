# listOAuthClients

GET `/oauth-clients`

Enumerate OAuth Clients

Lists one owner's OAuth clients, the authenticated caller's by default.

Set `owner` to list another owner's clients, for example `port1/systems/zero` for the clients registered through dynamic client registration. Only the clients the caller may read (`oauth-client-read`) are returned, so a customer listing another owner sees none and an operator sees the clients its rules cover. `owner=~any` lists every owner's clients and requires an any-owner `oauth-client-read` grant (system zero, or an operator rule on `port1/principals/*/oauth-clients/*`); any other caller gets 403 before a client is read.

Requires a signed user/session or the existing authenticated client flow. The anonymous DCR delegated device profile cannot invoke this operation.

## Authorization

```yaml
path: /oauth-clients
runtimePath: /oauth-clients
method: GET
operationId: listOAuthClients
security:
  - oauth2: []
  - bearerAuth: []
delegated: false
resourcePermissionRequired: true
```

## Complete operation contract

```yaml
path: /oauth-clients
get:
  operationId: listOAuthClients
  tags:
    - Clients
  description: >-
    Lists one owner's OAuth clients, the authenticated caller's by default.


    Set `owner` to list another owner's clients, for example `port1/systems/zero` for the clients
    registered through dynamic client registration. Only the clients the caller may read
    (`oauth-client-read`) are returned, so a customer listing another owner sees none and an
    operator sees the clients its rules cover. `owner=~any` lists every owner's clients and requires
    an any-owner `oauth-client-read` grant (system zero, or an operator rule on
    `port1/principals/*/oauth-clients/*`); any other caller gets 403 before a client is read.


    Requires a signed user/session or the existing authenticated client flow. The anonymous DCR
    delegated device profile cannot invoke this operation.
  parameters:
    - $ref: /docs/references/parameters/OwnerQuery.json
    - $ref: /docs/references/parameters/NextTokenQuery.json
    - $ref: /docs/references/parameters/MaxResultsQuery.json
    - $ref: /docs/references/parameters/ExpandQuery.json
  responses:
    '200':
      description: OAuth clients retrieved successfully
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/EnumerateOAuthClientsResponse.json
          example:
            results:
              - id: port1/principals/example/oauth-clients/11111111-1111-4111-8111-111111111111
                clientId: port1/principals/example/oauth-clients/11111111-1111-4111-8111-111111111111
                etag: '"1"'
                clientName: Example dashboard
                redirectUris:
                  - https://app.example.com/oauth/callback
                grantTypes:
                  - authorization_code
                  - refresh_token
                responseTypes:
                  - code
                tokenEndpointAuthMethod: client_secret_post
                requiresPkce: true
                ownerId: port1/principals/example
            paginationContext:
              maxResults: 50
    '400':
      description: Invalid request payload
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: BAD_REQUEST
            code: BAD_REQUEST
            message: Check the request fields and use the required request headers.
    '401':
      description: Unauthorized - invalid or missing authentication token
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: UNAUTHORIZED
            code: UNAUTHORIZED
            message: Sign in before managing OAuth clients.
    '403':
      description: Current OAuth client management permission denied.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: FORBIDDEN
            code: FORBIDDEN
            message: You do not have permission to manage this OAuth client.
    '500':
      description: Internal server error
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: INTERNAL_SERVER_ERROR
            code: INTERNAL
            message: The request could not be completed; retry with the same request key.
  x-portos-delegated: false
  x-portos-resource-permission: true
  security:
    - oauth2: []
    - bearerAuth: []
  summary: Enumerate OAuth Clients
```

## Linked components

- [ExpandQuery.json](/docs/references/parameters/ExpandQuery.json)
- [MaxResultsQuery.json](/docs/references/parameters/MaxResultsQuery.json)
- [NextTokenQuery.json](/docs/references/parameters/NextTokenQuery.json)
- [OwnerQuery.json](/docs/references/parameters/OwnerQuery.json)
- [EnumerateOAuthClientsResponse.json](/docs/references/schemas/EnumerateOAuthClientsResponse.json)
- [Error.json](/docs/references/schemas/Error.json)

Follow only the linked components needed for this operation. [Schema directory](/docs/for-ai/schemas.md). [Auth guide](/docs/for-ai/guides/authentication-and-dcr.md).
