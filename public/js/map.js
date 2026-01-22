
mapboxgl.accessToken = mapToken;
if (!listing.geometry.coordinates || listing.geometry.coordinates.length === 0) {
  console.error("No coordinates available for this listing");
  
  listing.geometry.coordinates = [0, 0]; 
}

const map = new mapboxgl.Map({
  container: 'map',
  style: 'mapbox://styles/mapbox/standard-satellite',
  center: listing.geometry.coordinates,
  zoom: 8
});

const layerList = document.getElementById('menu');
if (layerList) {
  const inputs = layerList.getElementsByTagName('input');

  for (const input of inputs) {
    input.onclick = (layer) => {
      const layerId = layer.target.id;
      map.setStyle('mapbox://styles/mapbox/' + layerId);
    };
  }
}

const marker = new mapboxgl.Marker({ color: "red" })
  .setLngLat(listing.geometry.coordinates)
  .setPopup(
    new mapboxgl.Popup({ offset: 25 })
      .setHTML(`<h4>${listing.title}</h4><p>Exact Location Will Be Provided!</p>`)
  )
  .addTo(map);