# Indian Ocean map

`indian-ocean.svg` uses the [Natural Earth 1:10m country boundaries](https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_10m_admin_0_countries.geojson) and [reef and atoll lines](https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_10m_reefs.geojson). Both datasets are [public domain](https://www.naturalearthdata.com/about/terms-of-use/). The map is north-up with an equirectangular projection and an 8° N standard parallel. The reef lines make the Maldives island chain legible at this scale. This map is decorative cartography for the story.

The map and its overlay use the same fixed viewport. Adjust the corresponding coordinates in `src/config/birthdayConfig.js` to change the Maldives reference location. Malé’s default coordinates are from [GeoNames](https://www.geonames.org/1282027/male.html).
