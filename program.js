// program.js – crea el viewer, centra en Colombia (map.geojson) y carga scena.czml
(async function () {
  // (Opcional) solo si usarás terreno Ion:
  Cesium.Ion.defaultAccessToken =
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiIyYzZjNjkwNy1hNmJjLTQ3Y2EtOWQ5NS0yYzM4Mzk0YzkzNjciLCJpZCI6MzE4NTIsInNjb3BlcyI6WyJhc3IiLCJnYyJdLCJpYXQiOjE1OTYwNjUyNzB9.RvMzC5gf0JKfZzhl3nX0g60_MqWICPLGfshdhNhscH4';

  const viewer = new Cesium.Viewer('cesiumContainer', {
    terrain: Cesium.Terrain.fromWorldTerrain(),
    animation: true,
    timeline: true,
    geocoder: false
  });

  // Haz visible el viewer en la consola si lo necesitas
  window.viewer = viewer;

  // 1) Cargar el CZML (usa exactamente 'scena.czml')
  try {
    const ds = await Cesium.CzmlDataSource.load('scena.czml');
    await viewer.dataSources.add(ds);

    // Sincroniza el reloj con el del CZML si está definido
    const clock = ds.clock || ds._clock;
    if (clock) {
      viewer.clock.startTime = clock.startTime.clone();
      viewer.clock.stopTime = clock.stopTime.clone();
      viewer.clock.currentTime = clock.currentTime.clone();
      viewer.clock.clockRange = clock.clockRange;
      if (clock.multiplier) viewer.clock.multiplier = clock.multiplier;
      viewer.timeline.zoomTo(clock.startTime, clock.stopTime);
    }

    await viewer.zoomTo(ds);
  } catch (e) {
    console.error('Error cargando scena.czml:', e);
  }

  // 2) Cargar el GeoJSON para centrar en Colombia
  try {
    const geo = await Cesium.GeoJsonDataSource.load('map.geojson', { clampToGround: false });
    await viewer.dataSources.add(geo);
    viewer.flyTo(geo, { duration: 1.5 });
  } catch (e) {
    console.error('Error cargando map.geojson:', e);
  }
})();
