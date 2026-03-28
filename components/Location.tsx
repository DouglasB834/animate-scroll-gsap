"use client"

import React from "react"
import { Map, MapControls, MapClusterLayer } from "./ui/map"

const MOCK_DATA: GeoJSON.FeatureCollection<GeoJSON.Point> = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      properties: { id: 1, name: "Restaurante A" },
      geometry: { type: "Point", coordinates: [-46.6333, -23.5505] }, // São Paulo example
    },
    {
      type: "Feature",
      properties: { id: 2, name: "Restaurante B" },
      geometry: { type: "Point", coordinates: [-46.635, -23.552] },
    },
    {
      type: "Feature",
      properties: { id: 3, name: "Restaurante C" },
      geometry: { type: "Point", coordinates: [-46.638, -23.555] },
    },
    {
      type: "Feature",
      properties: { id: 4, name: "Restaurante D" },
      geometry: { type: "Point", coordinates: [-46.640, -23.548] },
    },
  ],
}

export const Location = () => {
  return (
    <section
      id="location"
      className="location relative flex h-svh w-full flex-col items-center justify-center bg-[#cecec61b] text-center px-8"
    >
      <div className="mb-8 max-w-2xl">
        <h2 className="text-4xl font-normal tracking-tight mb-4">Descubra Novos Sabores</h2>
        <p className="text-lg opacity-70">
          Encontre os melhores lugares para momentos especiais. Pesquisamos e selecionamos
          experiências gastronômicas únicas para você e quem você ama.
        </p>
      </div>
      
      <div className="w-full h-[60svh] max-w-5xl rounded-2xl overflow-hidden border border-border shadow-2xl relative">
        <Map
          center={[-46.6333, -23.5505]}
          zoom={13}
          className="w-full h-full"
        >
          <MapControls position="bottom-right" showZoom showLocate />
          <MapClusterLayer
            data={MOCK_DATA}
            clusterColors={["#fbcfe8", "#f472b6", "#db2777"]} // Soft pinks for a "couple/innocence" feel
            pointColor="#db2777"
          />
        </Map>
      </div>
    </section>
  )
}
