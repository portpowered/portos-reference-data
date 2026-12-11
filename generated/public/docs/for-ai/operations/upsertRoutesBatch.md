# upsertRoutesBatch

POST `/routes-manage`

Manage Provider Routes

Atomically reconciles one provider report, including routes, endpoint creation and the provider group graph. Reported state is observed state; it cannot replace customer route documents or their associations. Partial reports never prune omitted routes. IDs on reports may identify existing routes only; new resources receive server-assigned IDs. Response receipts are retained for 24 hours.

## Authorization

```yaml
path: /routes-manage
runtimePath: /routes-manage
method: POST
operationId: upsertRoutesBatch
security:
  - bearerAuth: []
delegated: false
resourcePermissionRequired: true
```

## Complete operation contract

```yaml
path: /routes-manage
post:
  operationId: upsertRoutesBatch
  summary: Manage Provider Routes
  tags:
    - Routes
  description: >-
    Atomically reconciles one provider report, including routes, endpoint creation and the provider
    group graph. Reported state is observed state; it cannot replace customer route documents or
    their associations. Partial reports never prune omitted routes. IDs on reports may identify
    existing routes only; new resources receive server-assigned IDs. Response receipts are retained
    for 24 hours.
  security:
    - bearerAuth: []
  x-portos-delegated: false
  x-portos-resource-permission: true
  parameters:
    - $ref: /docs/references/parameters/IdempotencyKey.json
  requestBody:
    required: true
    content:
      application/json:
        schema:
          $ref: /docs/references/schemas/RoutesManageRequest.json
        example:
          operations:
            - requestId: office-light-report
              report:
                pluginIdentity:
                  pluginType: HTTP
                  pluginId: port1/principals/example/plugins/office-bridge
                authLinkIdentity: __none__
                routes:
                  - associatedPluginRouteId: office-light
                    pluginProfileId: dimmable-light
                    externalId: office-light
                    name:
                      type: PLAIN
                      value: Office light
                    interfaces:
                      - name: port1/systems/zero/capability-interfaces/power
                        version: '1.0'
                        messages:
                          - name: turn-on
                          - name: turn-off
                    ontologicalTypes:
                      - light
  responses:
    '200':
      description: Per-report results and errors. An error means the entire report rolled back.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/RoutesManageResponse.json
          examples:
            committed:
              summary: The report and its route were committed atomically.
              value:
                status: COMMITTED
                results:
                  - requestId: office-light-report
                    routes:
                      - id: port1/principals/example/routes/office-light
                        etag: '"v1"'
                        associatedPluginId: port1/principals/example/plugins/office-bridge
                        associatedPluginRouteId: office-light
                        associatedAuthLinkId: __none__
                        associatedEndpointId: port1/principals/example/endpoints/office-light
                        externalId: office-light
                        pluginProfileId: dimmable-light
                        name:
                          type: PLAIN
                          value: Office light
                        interfaces:
                          - name: port1/systems/zero/capability-interfaces/power
                            version: '1.0'
                            messages:
                              - name: turn-on
                              - name: turn-off
                        ontologicalTypes:
                          - light
                errors: []
            rejected:
              summary: An unknown existing route ID rejects the report without writes.
              value:
                status: FAILED
                results: []
                errors:
                  - requestId: office-light-report
                    code: NOT_FOUND
                    family: NOT_FOUND
                    status: 404
                    message: The reported route ID does not exist. Omit id to create a new route.
    '400':
      description: Invalid request or missing Idempotency-Key.
    '409':
      description: Idempotency key in flight.
    '422':
      description: Idempotency key payload conflict.
```

## Linked components

- [IdempotencyKey.json](/docs/references/parameters/IdempotencyKey.json)
- [RoutesManageRequest.json](/docs/references/schemas/RoutesManageRequest.json)
- [RoutesManageResponse.json](/docs/references/schemas/RoutesManageResponse.json)

Follow only the linked components needed for this operation. [Schema directory](/docs/for-ai/schemas.md). [Auth guide](/docs/for-ai/guides/authentication-and-dcr.md).
