/** Public, build-time device catalog contract. Unknown facts are absent, never inferred. */
export const deviceCatalogPageSize = 20
export type LocalizedText = { en: string; [language: string]: string }
export type Ecosystem = 'HOME_ASSISTANT' | 'ALEXA' | 'GOOGLE_HOME' | 'APPLE_HOME' | 'SMARTTHINGS' | 'PORT_OS'
export type Support = 'YES' | 'NO' | 'UNKNOWN'
export type LocalSupport = 'YES' | 'NO' | 'PARTIAL'
export type Radio = 'WIFI_2_4' | 'WIFI_5' | 'THREAD' | 'BLUETOOTH' | 'ZIGBEE' | 'ZWAVE' | 'ETHERNET'
/** UNSPECIFIED establishes Matter support while leaving transport unasserted. */
export type MatterSupport = 'NONE' | 'WIFI' | 'THREAD' | 'ETHERNET' | 'BRIDGE' | 'UNSPECIFIED'
export type HubRequirement = 'NONE' | 'OPTIONAL' | 'REQUIRED'
export type ConnectionPath = 'NATIVE' | 'MATTER' | 'HUB' | 'CLOUD'
export type CatalogIdentityKind = 'MODEL' | 'PRODUCT_LINE' | 'SOFTWARE'
export interface DeviceSource {
  id: string
  kind: 'CERTIFICATION_DIRECTORY' | 'MATTER_DCL' | 'MANUFACTURER' | 'OPEN_DATABASE' | 'PORT_OS' | 'REPORT'
  program?: Exclude<Ecosystem, 'PORT_OS'> | 'MATTER' | 'THREAD'
  url: string
  fields: string[]
  checkedAt: string
  /** Required for model-specific Port OS evidence; validated against the plugin manifest. */
  pluginId?: string
  /** Optional source assertions make contradictory evidence a validation error. */
  claims?: Record<string, unknown>
}
export interface WorksWithRecord {
  support: Support
  path?: ConnectionPath
  local?: LocalSupport
  certified?: boolean
  capabilities?: string[]
  sources: string[]
  integrationGuide?: string
}
export interface BuyLink { retailer: string; url: string; checkedAt: string }
export interface DeviceVariant {
  regions: string[]
  status: 'AVAILABLE' | 'DISCONTINUED' | 'ANNOUNCED'
  checkedAt: string
  sku?: string
  color?: string
  /** Observed price on checkedAt, never a guaranteed current or typical price. */
  price?: { amount: number; currency: string; checkedAt: string }
  gtins?: { kind: 'UPC' | 'EAN' | 'JAN' | 'GTIN'; value: string; company?: string }[]
  asins?: { marketplace: string; asin: string }[]
  retailerIds?: Record<string, string>
  plug?: string
  voltage?: string
  radioBands?: string[]
  certifications?: { mark: 'FCC' | 'CE' | 'UKCA' | 'TELEC' | 'KC' | 'NCC'; number?: string }[]
  cloudRegion?: string
  name?: LocalizedText
  buyLinks?: BuyLink[]
}
export interface DeviceImage { key: string; alt: LocalizedText; credit: string; url: string; license: string; regions?: string[] }
export interface DeviceDeliveryImage { uri: string; alt: string; width: number; height: number; credit: string; sourceUrl: string; license: string; originalUrl?: string; licenseUrl?: string }
export type DeviceGraphSection = 'nodes' | 'edges' | 'aliases' | 'idAliases' | 'sourceCoverage'
export interface DeviceGraphManifest {
  version: 2; format: 'PORT_OS_DEVICE_GRAPH_MANIFEST'; graphVersion: 1; maxShardBytes: number
  counts: Record<DeviceGraphSection, number>
  shards: { section: DeviceGraphSection; path: string; count: number; bytes: number }[]
}
export interface DeviceGraph {
  version: 1
  nodes: { id: string; kind: string; [field: string]: unknown }[]
  edges: { from: string; to: string; kind: string; sources?: string[]; [field: string]: unknown }[]
  aliases: Record<string, string[]>; idAliases: Record<string, string>; sourceCoverage: Record<string, number>
}
/** Selected-item delivery adds only its resolved approved photo to the strict source record. */
export type DeviceDetailRecord = DeviceRecord & { deliveryImage?: DeviceDeliveryImage; deliveryImages?: DeviceDeliveryImage[] }
/** Only explicit reviewed identity merges may publish a one-hop legacy record alias. */
export interface DeviceRecordAlias { version: 1; canonicalId: string }
export interface DeviceRecordBase {
  id: string
  brand: string
  model: string
  identityKind?: CatalogIdentityKind
  name: LocalizedText
  identifiers?: { mpn?: string; matterVidPid?: string; zigbeeModelId?: string; zwaveIds?: { manufacturer: string; productType: string; productId: string }[]; fccId?: string }
  variants: DeviceVariant[]
  radios?: Radio[]
  matter?: { support: MatterSupport; vid?: number; pid?: number; certificationId?: string; deviceTypes?: string[]; clusters?: string[] }
  hub?: { requirement: HubRequirement; options?: string[] }
  power?: 'MAINS' | 'BATTERY' | 'HARDWIRED'
  battery?: { type: string; count: number; replaceable: boolean }
  /** Device-level control; ecosystem-specific paths remain in worksWith. */
  control?: { local?: LocalSupport; remote?: LocalSupport; remoteRequiresHub?: boolean }
  /** Physical/user functions do not create or imply Port OS capability support. */
  functions?: LocalizedText[]
  subscription?: { required: boolean; features?: string[] }
  worksWith?: Partial<Record<Ecosystem, WorksWithRecord>>
  capabilities?: string[]
  sources: DeviceSource[]
  images?: DeviceImage[]
}
export interface LightFields { color?: 'RGB' | 'TUNABLE_WHITE' | 'WHITE'; kelvinRange?: [number, number]; lumens?: number; minDimPercent?: number; cri?: number; form?: string }
export interface PlugFields { maxLoadWatts?: number; energyMetering?: boolean; outlets?: number; neutralRequired?: boolean }
export interface CameraFields { resolution?: string; liveView?: ('WEBRTC' | 'RTSP' | 'ONVIF')[]; localStorage?: boolean; detections?: ('MOTION' | 'PERSON' | 'PACKAGE' | 'VEHICLE')[]; twoWayAudio?: boolean; power?: 'MAINS' | 'BATTERY' | 'HARDWIRED' }
export interface LockFields { access?: ('PIN' | 'NFC' | 'FINGERPRINT' | 'APP')[]; autoLock?: boolean; doorSensor?: boolean }
export interface ThermostatFields { heatPump?: boolean; cWireRequired?: boolean; remoteSensors?: boolean }
export interface TelevisionFields { platform?: 'GOOGLE_TV' | 'TIZEN' | 'WEBOS' | 'ROKU' | 'FIRE_TV'; airplay?: boolean; chromecast?: boolean; hdmiCec?: boolean }
export interface VacuumFields { mop?: boolean; mapping?: boolean; selfEmpty?: boolean; camera?: boolean }
export interface SensorFields { measures?: ('motion' | 'contact' | 'temperature' | 'humidity' | 'leak' | 'air quality' | 'light' | 'smoke' | 'carbon monoxide')[] }
export type DeviceRecord = DeviceRecordBase & (
  | { type: 'LIGHT' | 'LIGHTBULB'; typeFields?: LightFields }
  | { type: 'PLUG' | 'SMARTPLUG' | 'SWITCH'; typeFields?: PlugFields }
  | { type: 'CAMERA' | 'DOORBELL'; typeFields?: CameraFields }
  | { type: 'SMARTLOCK'; typeFields?: LockFields }
  | { type: 'THERMOSTAT'; typeFields?: ThermostatFields }
  | { type: 'TELEVISION' | 'STREAMING_DEVICE'; typeFields?: TelevisionFields }
  | { type: 'ROBOT_VACUUM' | 'VACUUM_CLEANER'; typeFields?: VacuumFields }
  | { type: 'SENSOR' | 'MOTION_SENSOR' | 'CONTACT_SENSOR' | 'TEMPERATURE_SENSOR' | 'HUMIDITY_SENSOR' | 'WATER_LEAK_SENSOR' | 'AIR_QUALITY_MONITOR' | 'LIGHT_SENSOR' | 'SMOKE_SENSOR' | 'CARBON_MONOXIDE_SENSOR'; typeFields?: SensorFields }
  | { type: 'AIR_CONDITIONER' | 'AIR_FRESHENER' | 'AIR_PURIFIER' | 'APPLICATION' | 'AUTO_ACCESSORY' | 'BATTERY_STORAGE' | 'BLUETOOTH_SPEAKER' | 'BURNER' | 'CHRISTMAS_TREE' | 'COFFEE_MAKER' | 'COMPUTER' | 'COOKING_APPLIANCE' | 'COOKTOP' | 'COOLING_CABINET' | 'DISHWASHER' | 'DOOR' | 'DRYER' | 'EV_CHARGER' | 'EXTERIOR_BLIND' | 'FAN' | 'GAME_CONSOLE' | 'GARAGE_DOOR' | 'HEADPHONES' | 'HUB' | 'HUMIDIFIER' | 'INTERIOR_BLIND' | 'LAPTOP' | 'MICROWAVE' | 'MOBILE_PHONE' | 'MUSIC_SYSTEM' | 'NETWORK_HARDWARE' | 'OTHER' | 'OVEN' | 'PHONE' | 'PLUGIN' | 'PRINTER' | 'REFRIGERATOR' | 'REMOTE' | 'ROUTER' | 'SCALE' | 'SCREEN' | 'SECURITY_PANEL' | 'SECURITY_SYSTEM' | 'SIREN' | 'SLOW_COOKER' | 'SOLAR_INVERTER' | 'SPEAKER' | 'TABLET' | 'TRACKER' | 'VEHICLE' | 'VOICE_ASSISTANT' | 'WASHER' | 'WATER_HEATER' | 'WATER_VALVE' | 'WEARABLE'; typeFields?: Record<string, never> }
)
export interface DeviceSearchRecord {
  id: string; brand: string; model: string; name: LocalizedText; type: DeviceRecord['type']; radios: Radio[]
  identityKind?: CatalogIdentityKind
  /** Observed alternate names/models from correlated source evidence. */
  aliases?: string[]
  /** Curated detail pages or the bounded generic imported-item view. */
  href?: string
  /** Approved small WebP; listings never load the complete asset manifest or full-size photos. */
  thumbnail?: { uri: string; alt: string; width: number; height: number; bytes: number; credit: string; license: string; sourceUrl: string }
  matter?: MatterSupport; hub?: HubRequirement; regions: string[]
  worksWith: Partial<Record<Ecosystem, Support>>; local: Partial<Record<Ecosystem, LocalSupport>>
  /** Explicit features exposed by each positively supported ecosystem; missing is unknown. */
  capabilitiesByEcosystem?: Partial<Record<Ecosystem, string[]>>
  /** Explicit connection paths for positively supported ecosystems only. */
  pathsByEcosystem?: Partial<Record<Ecosystem, ConnectionPath>>
  capabilities: string[]; typeFields: NonNullable<DeviceRecord['typeFields']>
}
export interface DeviceCatalog { devices: DeviceRecord[] }
export interface DeviceSearchIndex { devices: DeviceSearchRecord[] }
export interface DeviceCatalogFacet { value: string; count: number }
/** Conservative observed unions for pruning impossible shards, never for final matching. */
export interface DeviceCatalogShardRouting {
  brands: string[]
  ecosystems: Ecosystem[]
  protocols: string[]
  hubs: (HubRequirement | 'UNKNOWN')[]
  capabilities: string[]
  regions: string[]
}
export interface DeviceCatalogShard {
  type: DeviceRecord['type']; count: number; href: string
  /** Absent on older manifests; clients must retain those shards. Empty unions are authoritative. */
  routing?: DeviceCatalogShardRouting
}
export interface DeviceCatalogSource {
  sourceId: string
  revision: string
  license: string
  licenseUrl: string
  checkedAt: string
  count: number
  canonicalCount: number
  notices: { name: string; href: string }[]
}
/** Small bootstrap metadata; search records and selected detail facts load independently. */
export interface DeviceCatalogManifest {
  version: 1
  language: string
  total: number
  pageSize: number
  shardSize: number
  staticDetailIds: string[]
  shards: DeviceCatalogShard[]
  types: DeviceCatalogFacet[]
  /** Hardware manufacturers only; software publishers remain searchable on application records. */
  brands: DeviceCatalogFacet[]
  regions: DeviceCatalogFacet[]
  protocols: DeviceCatalogFacet[]
  ecosystems: DeviceCatalogFacet[]
  identityKinds?: DeviceCatalogFacet[]
  capabilities?: DeviceCatalogFacet[]
  capabilitiesByEcosystem?: Partial<Record<Ecosystem, DeviceCatalogFacet[]>>
  hubs?: DeviceCatalogFacet[]
  localControl?: DeviceCatalogFacet[]
  localControlByEcosystem?: Partial<Record<Ecosystem, DeviceCatalogFacet[]>>
  connectionPaths?: DeviceCatalogFacet[]
  connectionPathsByEcosystem?: Partial<Record<Ecosystem, DeviceCatalogFacet[]>>
  /** Source categorical/boolean/enum-array facts, retaining explicit false values. */
  typeFields?: Record<string, DeviceCatalogFacet[]>
  sources?: DeviceCatalogSource[]
}
