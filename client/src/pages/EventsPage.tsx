import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useLocation } from "wouter";
import { useEffect, useState } from "react";
import { Loader2, Calendar, MapPin, Plus, Trash2, Edit2 } from "lucide-react";
import { trpc } from "@/lib/trpc";

interface Event {
  id: number;
  title: string;
  description?: string;
  date: Date;
  location?: string;
  latitude?: string;
  longitude?: string;
  imageUrl?: string;
}

export default function EventsPage() {
  const { isAuthenticated, loading, user } = useAuth();
  const [, navigate] = useLocation();
  
  const [events, setEvents] = useState<Event[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    date: "",
    location: "",
  });

  const { data: eventsData, isLoading: eventsLoading } = trpc.events.list.useQuery();
  const createEventMutation = trpc.events.create.useMutation();
  const deleteEventMutation = trpc.events.delete.useMutation();

  useEffect(() => {
    if (!isAuthenticated && !loading) {
      navigate("/login");
    }
  }, [isAuthenticated, loading, navigate]);

  useEffect(() => {
    if (eventsData) {
      setEvents(eventsData as Event[]);
    }
  }, [eventsData]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCreateEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title.trim() || !formData.date) {
      alert("Por favor, preencha o titulo e a data do evento");
      return;
    }

    try {
      await createEventMutation.mutateAsync({
        title: formData.title,
        description: formData.description || undefined,
        date: new Date(formData.date),
        location: formData.location || undefined,
      });
      setFormData({
        title: "",
        description: "",
        date: "",
        location: "",
      });
      setIsCreating(false);
    } catch (error) {
      console.error("Erro ao criar evento:", error);
    }
  };

  const handleDeleteEvent = async (id: number) => {
    try {
      await deleteEventMutation.mutateAsync({ id });
      setSelectedEvent(null);
    } catch (error) {
      console.error("Erro ao deletar evento:", error);
    }
  };

  const formatDate = (date: any) => {
    if (typeof date === "string") {
      return new Date(date).toLocaleDateString("pt-BR");
    }
    return date.toLocaleDateString("pt-BR");
  };

  if (loading || eventsLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-green-50">
        <Loader2 className="animate-spin w-12 h-12 text-blue-600" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex">
      <div className="flex-1 p-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-4xl font-bold text-gray-800 flex items-center gap-3">
              <Calendar className="w-10 h-10 text-green-600" />
              Eventos da Cidade
            </h1>
            {user && (
              <Button
                onClick={() => setIsCreating(!isCreating)}
                className={`${
                  isCreating ? "bg-red-500 hover:bg-red-600" : "bg-green-500 hover:bg-green-600"
                } text-white font-semibold py-3 px-6 rounded-lg shadow-lg transition-all duration-200`}
              >
                <Plus className="w-5 h-5 mr-2" />
                {isCreating ? "Cancelar" : "Novo Evento"}
              </Button>
            )}
          </div>

          {isCreating && (
            <Card className="mb-8 border-2 border-green-300 bg-green-50">
              <CardHeader>
                <CardTitle>Criar Novo Evento</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleCreateEvent} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Titulo do Evento
                    </label>
                    <Input
                      type="text"
                      name="title"
                      placeholder="Ex: Festival de Musica"
                      value={formData.title}
                      onChange={handleInputChange}
                      className="border-2 border-green-300"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Descricao
                    </label>
                    <textarea
                      name="description"
                      placeholder="Descreva o evento..."
                      value={formData.description}
                      onChange={handleInputChange}
                      className="w-full border-2 border-green-300 rounded-lg px-3 py-2 min-h-24"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Data do Evento
                      </label>
                      <Input
                        type="datetime-local"
                        name="date"
                        value={formData.date}
                        onChange={handleInputChange}
                        className="border-2 border-green-300"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Local
                      </label>
                      <Input
                        type="text"
                        name="location"
                        placeholder="Ex: Praca Central"
                        value={formData.location}
                        onChange={handleInputChange}
                        className="border-2 border-green-300"
                      />
                    </div>
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg"
                  >
                    Criar Evento
                  </Button>
                </form>
              </CardContent>
            </Card>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.length === 0 ? (
              <div className="col-span-full text-center py-12">
                <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">Nenhum evento cadastrado ainda</p>
              </div>
            ) : (
              events.map((event) => (
                <Card
                  key={event.id}
                  className="border-2 border-green-200 hover:border-green-500 transition-all duration-200 cursor-pointer hover:shadow-lg"
                  onClick={() => setSelectedEvent(event)}
                >
                  <CardHeader className="bg-gradient-to-r from-green-100 to-green-50">
                    <CardTitle className="text-lg text-gray-800">{event.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-4 space-y-3">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Calendar className="w-4 h-4 text-green-600" />
                      <span className="text-sm">{formatDate(event.date)}</span>
                    </div>
                    {event.location && (
                      <div className="flex items-center gap-2 text-gray-600">
                        <MapPin className="w-4 h-4 text-green-600" />
                        <span className="text-sm">{event.location}</span>
                      </div>
                    )}
                    {event.description && (
                      <p className="text-sm text-gray-600 line-clamp-2">{event.description}</p>
                    )}
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </div>
      </div>

      {selectedEvent && (
        <aside className="w-96 bg-white border-l-2 border-green-200 shadow-lg flex flex-col p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-green-600">Detalhes do Evento</h2>
            <button
              onClick={() => setSelectedEvent(null)}
              className="text-gray-500 hover:text-gray-700 text-2xl"
            >
              ×
            </button>
          </div>

          <Card className="border-2 border-green-500 bg-green-50 flex-1">
            <CardHeader>
              <CardTitle className="text-xl">{selectedEvent.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-xs text-gray-600 font-semibold">DATA</p>
                <p className="text-lg font-semibold text-gray-800">{formatDate(selectedEvent.date)}</p>
              </div>

              {selectedEvent.location && (
                <div>
                  <p className="text-xs text-gray-600 font-semibold">LOCAL</p>
                  <p className="text-gray-800">{selectedEvent.location}</p>
                </div>
              )}

              {selectedEvent.description && (
                <div>
                  <p className="text-xs text-gray-600 font-semibold">DESCRICAO</p>
                  <p className="text-gray-700">{selectedEvent.description}</p>
                </div>
              )}

              {user && (
                <Button
                  onClick={() => handleDeleteEvent(selectedEvent.id)}
                  variant="destructive"
                  className="w-full mt-4"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Deletar Evento
                </Button>
              )}
            </CardContent>
          </Card>
        </aside>
      )}
    </div>
  );
}
