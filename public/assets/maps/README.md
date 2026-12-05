# Indian Ocean map

`indian-ocean.svg` uses the [public-domain](https://www.naturalearthdata.com/about/terms-of-use/) [Natural Earth 1:10m country boundaries](https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_10m_admin_0_countries.geojson) for southern India and Sri Lanka. The map is north-up with an equirectangular projection and an 8° N standard parallel.

The map and its overlay use the same viewport, defined by `mapFrame` in `src/utils/geography.js`. The route and distance use Bangalore and Colombo. To change the Sri Lanka reference city within the frame, update `locations.to` in `src/config/birthdayConfig.js`. The default coordinates for Colombo are from [GeoNames](https://www.geonames.org/1248991/colombo.html).
