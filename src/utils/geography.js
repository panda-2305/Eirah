// Match the preprojected Natural Earth artwork in public/assets/maps/indian-ocean.svg.
export const mapFrame = { width: 360, height: 400, west: 74.1, north: 15.9, scale: 36, standardLatitude: 8 };
const radians = (degrees) => degrees * Math.PI / 180;

export function project({ latitude, longitude }) {
  return {
    x: (longitude - mapFrame.west) * mapFrame.scale * Math.cos(radians(mapFrame.standardLatitude)),
    y: (mapFrame.north - latitude) * mapFrame.scale,
  };
}

export function straightLineKm(from, to) {
  const lat = radians(to.latitude - from.latitude);
  const lon = radians(to.longitude - from.longitude);
  const a = Math.sin(lat / 2) ** 2 + Math.cos(radians(from.latitude)) * Math.cos(radians(to.latitude)) * Math.sin(lon / 2) ** 2;
  return 6371.0088 * 2 * Math.asin(Math.sqrt(Math.min(1, a)));
}
