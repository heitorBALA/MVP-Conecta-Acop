import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { MapView } from "@/components/Map";
import { useLocation } from "wouter";
import { useEffect, useRef, useState } from "react";
import { Loader2, MapPin, Plus, Trash2, ZoomIn, ZoomOut } from "lucide-react";
import { trpc } from "@/lib/trpc";

interface Marker {
  id: number;
  name: string;
  latitude: string;
  longitude: string;
  category: string;
  description?: string;
}

export default function MapPage() {
  const { isAuthenticated, loading } = useAuth();
  const [, navigate] = useLocation();
  const googleMapRef = useRef<any>(null);
  const markersRef = useRef<Map<number, any>>(new Map());
  
  const [markers, setMarkers] = useState<Marker[]>([]);
  const [selectedMarker, setSelectedMarker] = useState<Marker | null>(null);
  const [newMarkerName, setNewMarkerName] = useState("");
  const [newMarkerCategory, setNewMarkerCategory] = useState("local");
  const [isAddingMarker, setIsAddingMarker] = useState(false);
  const [mapCenter] = useState({ lat: -6.1128, lng: -39.2639 });

  const { data: locationsData, isLoading: locationsLoading } = trpc.locations.list.useQuery();
  const createLocationMutation = trpc.locations.create.useMutation();
  const deleteLocationMutation = trpc.locations.delete.useMutation();

  useEffect(() => {
    if (!isAuthenticated && !loading) {
      navigate("/login");
    }
  }, [isAuthenticated, loading, navigate]);

  useEffect(() => {
    if (locationsData) {
      setMarkers(locationsData as Marker[]);
    }
  }, [locationsData]);

  const handleMapReady = (map: any) => {
    googleMapRef.current = map;
    
    map.addListener("click", (event: any) => {
      if (isAddingMarker && event.latLng) {
        const lat = event.latLng.lat().toString();
        const lng = event.latLng.lng().toString();
        handleAddMarker(lat, lng);
      }
    });
  };

  useEffect(() => {
    if (!googleMapRef.current || !window.google) return;

    markersRef.current.forEach((marker) => marker.setMap(null));
    markersRef.current.clear();

    markers.forEach((marker) => {
      const lat = parseFloat(marker.latitude);
      const lng = parseFloat(marker.longitude);

      const googleMarker = new window.google.maps.Marker({
        position: { lat, lng },
        map: googleMapRef.current,
        title: marker.name,
        icon: getCategoryIcon(marker.category),
      });

      googleMarker.addListener("click", () => {
        setSelectedMarker(marker);
      });

      markersRef.current.set(marker.id, googleMarker);
    });
  }, [markers]);

  const getCategoryIcon = (category: string) => {
    const categoryIcons: Record<string, string> = {
      local: "http://maps.google.com/mapfiles/ms/icons/blue-dot.png",
      evento: "http://maps.google.com/mapfiles/ms/icons/green-dot.png",
      historico: "http://maps.google.com/mapfiles/ms/icons/yellow-dot.png",
    };
    return categoryIcons[category] || categoryIcons.local;
  };

  const handleAddMarker = async (lat: string, lng: string) => {
    if (!newMarkerName.trim()) {
      alert("Por favor, insira um nome para o local");
      return;
    }

    try {
      await createLocationMutation.mutateAsync({
        name: newMarkerName,
        latitude: lat,
        longitude: lng,
        category: newMarkerCategory,
      });
      setNewMarkerName("");
      setIsAddingMarker(false);
    } catch (error) {
      console.error("Erro ao adicionar marcador:", error);
    }
  };

  const handleDeleteMarker = async (id: number) => {
    try {
      await deleteLocationMutation.mutateAsync({ id });
      setSelectedMarker(null);
    } catch (error) {
      console.error("Erro ao deletar marcador:", error);
    }
  };

  const handleZoomIn = () => {
    if (googleMapRef.current) {
      googleMapRef.current.setZoom((googleMapRef.current.getZoom() || 13) + 1);
    }
  };

  const handleZoomOut = () => {
    if (googleMapRef.current) {
      googleMapRef.current.setZoom((googleMapRef.current.getZoom() || 13) - 1);
    }
  };

  if (loading || locationsLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-green-50">
        <Loader2 className="animate-spin w-12 h-12 text-blue-600" />
      </div>
    );
  }

  const isAddingClass = isAddingMarker ? "bg-red-500 hover:bg-red-600" : "bg-green-500 hover:bg-green-600";

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex">
      <div className="flex-1 relative">
        <MapView
          center={mapCenter}
          zoom={13}
          className="w-full h-full"
          onMapReady={handleMapReady}
        />

        <div className="absolute top-4 right-4 flex flex-col gap-2">
          <Button
            onClick={handleZoomIn}
            className="w-12 h-12 p-0 bg-white border-2 border-blue-300 text-blue-600 hover:bg-blue-50 rounded-lg shadow-lg"
          >
            <ZoomIn className="w-6 h-6" />
          </Button>
          <Button
            onClick={handleZoomOut}
            className="w-12 h-12 p-0 bg-white border-2 border-blue-300 text-blue-600 hover:bg-blue-50 rounded-lg shadow-lg"
          >
            <ZoomOut className="w-6 h-6" />
          </Button>
        </div>

        <div className="absolute bottom-4 right-4">
          <Button
            onClick={() => setIsAddingMarker(!isAddingMarker)}
            className={`${isAddingClass} text-white font-semibold py-3 px-6 rounded-lg shadow-lg transition-all duration-200`}
          >
            <Plus className="w-5 h-5 mr-2" />
            {isAddingMarker ? "Cancelar" : "Adicionar Local"}
          </Button>
        </div>

        {isAddingMarker && (
          <div className="absolute top-4 left-4 bg-white rounded-lg shadow-lg p-4 max-w-xs">
            <h3 className="font-semibold text-gray-800 mb-3">Clique no mapa para adicionar um local</h3>
            <div className="space-y-3">
              <Input
                type="text"
                placeholder="Nome do local"
                value={newMarkerName}
                onChange={(e) => setNewMarkerName(e.target.value)}
                className="border-2 border-blue-200"
              />
              <select
                value={newMarkerCategory}
                onChange={(e) => setNewMarkerCategory(e.target.value)}
                className="w-full border-2 border-blue-200 rounded-lg px-3 py-2"
              >
                <option value="local">Local</option>
                <option value="evento">Evento</option>
                <option value="historico">Historico</option>
              </select>
            </div>
          </div>
        )}
      </div>

      <aside className="w-80 bg-white border-l-2 border-blue-200 shadow-lg flex flex-col">
        <div className="p-6 border-b-2 border-blue-200">
          <h2 className="text-2xl font-bold text-blue-600 flex items-center gap-2">
            <MapPin className="w-6 h-6" />
            Locais
          </h2>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {markers.length === 0 ? (
            <p className="text-gray-500 text-center py-8">Nenhum local marcado ainda</p>
          ) : (
            markers.map((marker) => {
              const isSelected = selectedMarker?.id === marker.id;
              const borderClass = isSelected ? "border-2 border-blue-500 bg-blue-50" : "border-2 border-gray-200 hover:border-blue-300";
              return (
                <Card
                  key={marker.id}
                  className={`cursor-pointer transition-all duration-200 ${borderClass}`}
                  onClick={() => setSelectedMarker(marker)}
                >
                  <CardContent className="p-3">
                    <h4 className="font-semibold text-gray-800">{marker.name}</h4>
                    <p className="text-xs text-gray-500 mt-1">{marker.category}</p>
                  </CardContent>
                </Card>
              );
            })
          )}
        </div>

        {selectedMarker && (
          <Card className="m-4 border-2 border-blue-500 bg-blue-50">
            <CardHeader>
              <CardTitle className="text-lg">{selectedMarker.name}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-xs text-gray-600">Categoria</p>
                <p className="font-semibold text-gray-800">{selectedMarker.category}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600">Coordenadas</p>
                <p className="font-mono text-xs text-gray-700">
                  {selectedMarker.latitude}, {selectedMarker.longitude}
                </p>
              </div>
              {selectedMarker.description && (
                <div>
                  <p className="text-xs text-gray-600">Descricao</p>
                  <p className="text-sm text-gray-700">{selectedMarker.description}</p>
                </div>
              )}
              <Button
                onClick={() => handleDeleteMarker(selectedMarker.id)}
                variant="destructive"
                className="w-full"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Deletar Local
              </Button>
            </CardContent>
          </Card>
        )}
      </aside>
    </div>
  );
}
