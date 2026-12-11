/** Public package discovery links are deliberately limited to authored directory pages. */
export const deviceCatalogPath = '/shop-devices';
export const deviceTypeSlugs = ['lights', 'plugs', 'cameras', 'locks', 'thermostats', 'tvs', 'vacuums', 'sensors', 'applications'];
export const deviceDiscoveryRoutes = new Set([`${deviceCatalogPath}/`, `${deviceCatalogPath}/about/`, ...deviceTypeSlugs.map(slug => `${deviceCatalogPath}/${slug}/`)]);
