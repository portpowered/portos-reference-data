import type { DeviceGraph, DeviceGraphManifest, DeviceGraphSection } from '@portpowered/reference-data/devices/types'

export const deviceGraphShardBytes: number
export const deviceGraphManifestBytes: number
export const deviceGraphSections: DeviceGraphSection[]
export function deviceGraphFiles(graph: DeviceGraph, options?: { maxShardBytes?: number }): { manifest: DeviceGraphManifest; files: Record<string, string> }
export function assembleDeviceGraph(manifest: DeviceGraphManifest, loadShard: (relativePath: string) => string): DeviceGraph
export function readStoredDeviceGraph(filename: string): DeviceGraph
