# upsertSecret

POST `/secrets`

Upsert Secret

Create a secret, which is a special type of data that is secured. 
Secrets are special data that can be very dangerous to use, and so is put in a special database. 

Some well known types of secrets include: 
Random secret data, access tokens, passwords, and various others. 

### Generic secrets
If you want to keep something secret, and have it super safe, you can create a secret. 
This secret is stored in portos with a unique resource identifier for a storage document. 

For example, maybe you have client credentials or something that is a generic json blob. 

i.e. https://api.portoperatingsystem.com/storage/secrets/portos1.secret.<UUID>

### Tokens
A specialized type of secret is a OAUTH token secret. This secret is often used to access plugins, so 
there are specialized indexes to make token look up faster. 


Requires a signed user/session or the existing authenticated client flow. The anonymous DCR delegated device profile cannot invoke this operation.

## Authorization

```yaml
path: /secrets
runtimePath: /secrets
method: POST
operationId: upsertSecret
security:
  - oauth2: []
  - bearerAuth: []
delegated: false
resourcePermissionRequired: true
```

## Complete operation contract

```yaml
path: /secrets
post:
  tags:
    - Secrets
  operationId: upsertSecret
  description: >-
    Create a secret, which is a special type of data that is secured. 

    Secrets are special data that can be very dangerous to use, and so is put in a special
    database. 


    Some well known types of secrets include: 

    Random secret data, access tokens, passwords, and various others. 


    ### Generic secrets

    If you want to keep something secret, and have it super safe, you can create a secret. 

    This secret is stored in portos with a unique resource identifier for a storage document. 


    For example, maybe you have client credentials or something that is a generic json blob. 


    i.e. https://api.portoperatingsystem.com/storage/secrets/portos1.secret.<UUID>


    ### Tokens

    A specialized type of secret is a OAUTH token secret. This secret is often used to access
    plugins, so 

    there are specialized indexes to make token look up faster. 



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
          $ref: /docs/references/schemas/UpsertSecretRequest.json
        example:
          secret:
            type: OAUTH2_CLIENT_CREDENTIALS
            clientId: example-client
            clientSecret: example-secret
  responses:
    '200':
      description: Secret created successfully
      headers:
        ETag:
          $ref: /docs/references/headers/ETag.json
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Secret.json
          example:
            id: port1/principals/alice/secrets/provider-key
            type: API_KEY
            ownerId: port1/principals/alice
            etag: '"1"'
    '400':
      description: Invalid request payload
    '401':
      description: Authentication is required
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: UNAUTHORIZED
            code: UNAUTHORIZED
            message: Authenticate before reading or changing this resource.
    '403':
      description: The caller may not perform this action
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: FORBIDDEN
            code: FORBIDDEN
            message: The caller may not perform this operation on this resource.
    '404':
      description: The named resource does not exist
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: NOT_FOUND
            code: NOT_FOUND
            message: The requested resource does not exist.
    '409':
      description: A request with this idempotency key is in flight
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: CONFLICT
            code: IDEMPOTENCY_KEY_IN_FLIGHT
            message: This request is in flight; retry the same key and payload later.
    '412':
      description: The current resource etag does not match If-Match
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: PRECONDITION_FAILED
            code: PRECONDITION_FAILED
            message: The resource changed; read it again and retry with its current etag.
    '422':
      description: The idempotency key was already used with another payload
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: UNPROCESSABLE_ENTITY
            code: IDEMPOTENCY_KEY_REUSED
            message: Use a new key for different request intent.
    '428':
      description: If-Match is required for a replacement or deletion
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            family: PRECONDITION_REQUIRED
            code: PRECONDITION_REQUIRED
            message: Read the resource and send its current strong If-Match etag.
    '500':
      description: Internal server error
  x-portos-delegated: false
  x-portos-resource-permission: true
  security:
    - oauth2: []
    - bearerAuth: []
  summary: Upsert Secret
```

## Linked components

- [ETag.json](/docs/references/headers/ETag.json)
- [ConditionalIfMatch.json](/docs/references/parameters/ConditionalIfMatch.json)
- [IdempotencyKey.json](/docs/references/parameters/IdempotencyKey.json)
- [Error.json](/docs/references/schemas/Error.json)
- [Secret.json](/docs/references/schemas/Secret.json)
- [UpsertSecretRequest.json](/docs/references/schemas/UpsertSecretRequest.json)

Follow only the linked components needed for this operation. [Schema directory](/docs/for-ai/schemas.md). [Auth guide](/docs/for-ai/guides/authentication-and-dcr.md).
