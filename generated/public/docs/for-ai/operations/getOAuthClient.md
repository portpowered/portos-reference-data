# getOAuthClient

GET `/{namespace}/{principalType}/{principalId}/oauth-clients/{clientId}`

Get OAuth Client

Retrieves details of a specific OAuth client

Requires a signed user/session or the existing authenticated client flow. The anonymous DCR delegated device profile cannot invoke this operation.

## Authorization

```yaml
path: /{namespace}/{principalType}/{principalId}/oauth-clients/{clientId}
runtimePath: /{namespace}/{principalType}/{principalId}/oauth-clients/{clientId}
method: GET
operationId: getOAuthClient
security:
  - oauth2: []
  - bearerAuth: []
delegated: false
resourcePermissionRequired: true
```

## Complete operation contract

```yaml
path: /{namespace}/{principalType}/{principalId}/oauth-clients/{clientId}
parameters:
  - name: namespace
    in: path
    required: true
    description: Resource namespace. Port OS resource identifiers use port1.
    schema:
      type: string
      pattern: ^port1$
get:
  operationId: getOAuthClient
  tags:
    - Clients
  description: >-
    Retrieves details of a specific OAuth client


    Requires a signed user/session or the existing authenticated client flow. The anonymous DCR
    delegated device profile cannot invoke this operation.
  parameters:
    - name: principalType
      in: path
      required: true
      schema:
        type: string
      description: The type of principal that owns the OAuth client
    - name: principalId
      in: path
      required: true
      schema:
        type: string
      description: The ID of the principal that owns the OAuth client
    - name: clientId
      in: path
      required: true
      schema:
        type: string
      description: The ID of the OAuth client to retrieve
    - name: expand
      in: query
      description: Expansion tokens that request related or computed fields for the returned resource.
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
  responses:
    '200':
      description: OAuth client retrieved successfully
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/OAuthClient.json
          example:
            id: port1/principals/example/oauth-clients/11111111-1111-4111-8111-111111111111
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
      headers:
        ETag:
          $ref: /docs/references/headers/ETag.json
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
    '404':
      description: OAuth client not found
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: NOT_FOUND
            code: NOT_FOUND
            message: The OAuth client or secret does not exist; refresh the list.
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
  summary: Get OAuth Client
```

## Linked components

- [ETag.json](/docs/references/headers/ETag.json)
- [Error.json](/docs/references/schemas/Error.json)
- [OAuthClient.json](/docs/references/schemas/OAuthClient.json)

Follow only the linked components needed for this operation. [Schema directory](/docs/for-ai/schemas.md). [Auth guide](/docs/for-ai/guides/authentication-and-dcr.md).
