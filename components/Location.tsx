
import { useEffect, useRef, useState } from "react"
import { MapRef } from "./ui/map"
import { LocationMap } from "./locations/locationmap";

const styles = {
  default: undefined,
  openstreetmap: "https://tiles.openfreemap.org/styles/bright",
  openstreetmap3d: "https://tiles.openfreemap.org/styles/liberty",
};


type StyleKey = keyof typeof styles;
export const Location = () => {

  const mapRef = useRef<MapRef>(null);
  const [style, setStyle] = useState<StyleKey>("default");
  const selectedStyle = styles[style];
  const is3D = style === "openstreetmap3d";

  useEffect(() => {
    mapRef.current?.easeTo({ pitch: is3D ? 60 : 0, duration: 500 });
  }, [is3D]);


  return (
    <section
      id="location"
      className="location relative flex h-svh w-full flex-col items-center justify-center  text-center px-8"
    >
      <div className="mb-8 max-w-2xl">
        <h2 className="text-4xl font-normal tracking-tight mb-4">Descubra Novos Sabores</h2>
        <p className="text-lg opacity-70">
          Encontre os melhores lugares para momentos especiais. Pesquisamos e selecionamos
          experiências gastronômicas únicas para você e quem você ama.
        </p>
      </div>
      <div>aqui</div>
      <LocationMap />

      {/* <div className="w-full h-[60svh] max-w-5xl rounded-2xl overflow-hidden border border-border shadow-2xl relative">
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
      </div> */}
    </section>
  )
}
