
import {
    Map,
    MapMarker,
    MarkerContent,
    MarkerLabel,
    MarkerPopup,
    MapRoute,
} from "@/components/ui/map";
import { Button } from "@/components/ui/button";
import { Star, Navigation, Clock, ExternalLink, X, Loader2, Car, PersonStanding } from "lucide-react";
import Image from "next/image";
import { useState, useCallback } from "react";
import { cn } from "@/lib/utils";

const restaurants = [
    {
        id: 1,
        name: "D.O.M. Restaurante",
        label: "Alta Gastronomia",
        category: "Contemporâneo",
        rating: 4.8,
        reviews: 3240,
        hours: "12:00 PM - 11:00 PM",
        image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=300&h=200&fit=crop",
        lng: -46.6669,
        lat: -23.5658,
    },
    {
        id: 2,
        name: "A Casa do Porco",
        label: "Premiado",
        category: "Brasileiro",
        rating: 4.9,
        reviews: 8750,
        hours: "12:00 PM - 11:00 PM",
        image: "https://images.unsplash.com/photo-1502301103665-0b95cc738def?w=300&h=200&fit=crop",
        lng: -46.6453,
        lat: -23.5448,
    },
    {
        id: 3,
        name: "Mani",
        label: "Romântico",
        category: "Autoral",
        rating: 4.7,
        reviews: 2150,
        hours: "1:00 PM - 11:30 PM",
        image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=300&h=200&fit=crop",
        lng: -46.6853,
        lat: -23.5604,
    },
    {
        id: 4,
        name: "Terraço Itália",
        label: "Vista Panorâmica",
        category: "Italiano",
        rating: 4.8,
        reviews: 5400,
        hours: "12:00 PM - 12:00 AM",
        image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=300&h=200&fit=crop",
        lng: -46.6438,
        lat: -23.5453,
    },
];

// Fixed user location for simulation
const USER_LOCATION: [number, number] = [-46.65, -23.58];

type RoutingProfile = "car" | "foot";

interface RouteInfo {
    distance: number;
    duration: number;
}

export function LocationMap() {
    const [activeRoute, setActiveRoute] = useState<[number, number][] | null>(null);
    const [destinationName, setDestinationName] = useState<string | null>(null);
    const [destinationCoords, setDestinationCoords] = useState<[number, number] | null>(null);
    const [profile, setProfile] = useState<RoutingProfile>("car");
    const [routeInfo, setRouteInfo] = useState<RouteInfo | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const fetchRoute = useCallback(async (destLng: number, destLat: number, currentProfile: RoutingProfile) => {
        setIsLoading(true);
        try {
            const url = `https://router.project-osrm.org/route/v1/${currentProfile}/${USER_LOCATION[0]},${USER_LOCATION[1]};${destLng},${destLat}?overview=full&geometries=geojson`;
            const response = await fetch(url);
            const data = await response.json();

            if (data.code === "Ok" && data.routes.length > 0) {
                const route = data.routes[0];
                setActiveRoute(route.geometry.coordinates);
                setRouteInfo({
                    distance: route.distance, // meters
                    duration: route.duration, // seconds
                });
            }
        } catch (error) {
            console.error("Error fetching route:", error);
        } finally {
            setIsLoading(false);
        }
    }, []);

    const handleGetDirections = useCallback((destLng: number, destLat: number, name: string) => {
        setDestinationName(name);
        setDestinationCoords([destLng, destLat]);
        fetchRoute(destLng, destLat, profile);
    }, [profile, fetchRoute]);

    const handleProfileChange = useCallback((newProfile: RoutingProfile) => {
        if (destinationCoords) {
            setProfile(newProfile);
            fetchRoute(destinationCoords[0], destinationCoords[1], newProfile);
        }
    }, [destinationCoords, fetchRoute]);

    const clearRoute = useCallback(() => {
        setActiveRoute(null);
        setDestinationName(null);
        setDestinationCoords(null);
        setRouteInfo(null);
    }, []);

    return (
        <div className="h-[600px] w-full relative">
            <div 
                className="h-full w-full overflow-hidden rounded-2xl border border-border bg-muted/50 shadow-inner"
                data-lenis-prevent
                onWheel={(e) => e.stopPropagation()}
            >
                <Map center={[-46.66, -23.56]} zoom={12}>
                    {/* Simulated User Marker */}
                    <MapMarker longitude={USER_LOCATION[0]} latitude={USER_LOCATION[1]}>
                        <MarkerContent>
                            <div className="size-4 rounded-full bg-blue-500 border-2 border-white shadow-lg animate-pulse" />
                            <MarkerLabel position="bottom">Você</MarkerLabel>
                        </MarkerContent>
                    </MapMarker>

                    {restaurants.map((place) => (
                        <MapMarker key={place.id} longitude={place.lng} latitude={place.lat}>
                            <MarkerContent>
                                <div className="size-6 rounded-full bg-rose-500 border-2 border-white shadow-lg cursor-pointer hover:scale-110 transition-transform flex items-center justify-center">
                                    <Star className="size-3 text-white fill-white" />
                                </div>
                                <MarkerLabel position="bottom" className="font-semibold">{place.label}</MarkerLabel>
                            </MarkerContent>
                            <MarkerPopup className="p-0 w-62">
                                <div className="relative h-32 overflow-hidden rounded-t-md">
                                    <Image
                                        fill
                                        src={place.image}
                                        alt={place.name}
                                        sizes="100vw"
                                        className="object-cover"
                                    />
                                </div>
                                <div className="space-y-2 p-3 text-left">
                                    <div>
                                        <span className="text-xs font-medium text-rose-500 uppercase tracking-wide">
                                            {place.category}
                                        </span>
                                        <h3 className="font-semibold text-foreground leading-tight">
                                            {place.name}
                                        </h3>
                                    </div>
                                    <div className="flex items-center gap-3 text-sm">
                                        <div className="flex items-center gap-1">
                                            <Star className="size-3.5 fill-amber-400 text-amber-400" />
                                            <span className="font-medium">{place.rating}</span>
                                            <span className="text-muted-foreground">
                                                ({place.reviews.toLocaleString()})
                                            </span>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                                        <Clock className="size-3.5" />
                                        <span>{place.hours}</span>
                                    </div>
                                    <div className="flex gap-2 pt-1">
                                        <Button 
                                            size="sm" 
                                            className="flex-1 h-8 bg-rose-500 hover:bg-rose-600"
                                            onClick={() => handleGetDirections(place.lng, place.lat, place.name)}
                                            disabled={isLoading}
                                        >
                                            {isLoading && destinationName === place.name ? (
                                                <Loader2 className="size-3 mr-1.5 animate-spin" />
                                            ) : (
                                                <Navigation className="size-3.5 mr-1.5" />
                                            )}
                                            Direções
                                        </Button>
                                        <Button size="sm" variant="outline" className="h-8">
                                            <ExternalLink className="size-3.5" />
                                        </Button>
                                    </div>
                                </div>
                            </MarkerPopup>
                        </MapMarker>
                    ))}

                    {/* Route Layer */}
                    {activeRoute && (
                        <MapRoute 
                            coordinates={activeRoute} 
                            color="#f43f5e" // Rose-500
                            width={4}
                            opacity={0.8}
                        />
                    )}
                </Map>
            </div>

            {/* Route Overlay Info */}
            {activeRoute && (
                <div className="absolute top-4 left-4 bg-background/95 backdrop-blur-sm border border-border p-4 rounded-xl shadow-2xl z-20 animate-in fade-in slide-in-from-top-4 flex flex-col gap-4 min-w-[280px]">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <div className="size-2 rounded-full bg-rose-500 animate-pulse" />
                            <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Rota Ativa</span>
                        </div>
                        <Button variant="ghost" size="icon" className="size-8 h-8 w-8 rounded-full hover:bg-muted" onClick={clearRoute}>
                            <X className="size-4" />
                        </Button>
                    </div>

                    <div className="space-y-1">
                        <p className="text-base font-semibold text-foreground">Para: {destinationName}</p>
                        {routeInfo && (
                            <div className="flex items-center gap-3 text-sm text-muted-foreground font-medium">
                                <span>{(routeInfo.distance / 1000).toFixed(1)} km</span>
                                <span className="text-border">•</span>
                                <span>{Math.round(routeInfo.duration / 60)} min</span>
                            </div>
                        )}
                    </div>

                    <div className="flex gap-2 p-1 bg-muted/50 rounded-lg">
                        <Button 
                            variant={profile === "car" ? "default" : "ghost"} 
                            size="sm" 
                            className={cn("flex-1 h-8 text-xs gap-1.5", profile === "car" && "bg-rose-500 hover:bg-rose-600")}
                            onClick={() => handleProfileChange("car")}
                            disabled={isLoading}
                        >
                            <Car className="size-3.5" />
                            <span>Carro</span>
                        </Button>
                        <Button 
                            variant={profile === "foot" ? "default" : "ghost"} 
                            size="sm" 
                            className={cn("flex-1 h-8 text-xs gap-1.5", profile === "foot" && "bg-rose-500 hover:bg-rose-600")}
                            onClick={() => handleProfileChange("foot")}
                            disabled={isLoading}
                        >
                            <PersonStanding className="size-3.5" />
                            <span>Andando</span>
                        </Button>
                    </div>

                    {isLoading && (
                        <div className="absolute inset-x-4 bottom-14 flex items-center justify-center pointer-events-none">
                            <div className="text-[10px] font-medium text-rose-500 animate-pulse">Atualizando rota...</div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
