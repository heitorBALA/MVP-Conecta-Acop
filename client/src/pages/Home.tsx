import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { APP_LOGO, APP_TITLE, getLoginUrl } from "@/const";
import { useEffect } from "react";
import { Loader2, Map, Calendar, BookOpen, LogOut } from "lucide-react";

export default function Home() {
  const { user, loading, isAuthenticated, logout } = useAuth();
  const [, navigate] = useLocation();

  useEffect(() => {
    if (!isAuthenticated && !loading) {
      navigate("/login");
    }
  }, [isAuthenticated, loading, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-green-50">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="animate-spin w-12 h-12 text-blue-600" />
          <p className="text-gray-600">Carregando...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex">
      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white border-b-2 border-blue-200 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src={APP_LOGO} alt={APP_TITLE} className="w-12 h-12 rounded-full" />
              <h1 className="text-2xl font-bold text-blue-600">{APP_TITLE}</h1>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">Bem-vindo, {user?.name || "Usuário"}!</span>
              <Button
                onClick={handleLogout}
                variant="outline"
                className="border-red-300 text-red-600 hover:bg-red-50"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Sair
              </Button>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-800 mb-8">Bem-vindo a {APP_TITLE}</h2>

            {/* Feature Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Map Card */}
              <div
                onClick={() => navigate("/mapa")}
                className="bg-white rounded-lg shadow-lg p-6 cursor-pointer hover:shadow-xl transition-all duration-200 transform hover:scale-105 border-2 border-blue-200"
              >
                <div className="flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                  <Map className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Mapa Interativo</h3>
                <p className="text-gray-600 mb-4">
                  Explore o mapa interativo 3D de Acopiara com zoom e marcações
                </p>
                <Button className="w-full bg-blue-500 hover:bg-blue-600">Explorar Mapa</Button>
              </div>

              {/* Events Card */}
              <div
                onClick={() => navigate("/eventos")}
                className="bg-white rounded-lg shadow-lg p-6 cursor-pointer hover:shadow-xl transition-all duration-200 transform hover:scale-105 border-2 border-green-200"
              >
                <div className="flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                  <Calendar className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Eventos da Cidade</h3>
                <p className="text-gray-600 mb-4">
                  Confira os eventos acontecendo em Acopiara
                </p>
                <Button className="w-full bg-green-500 hover:bg-green-600">Ver Eventos</Button>
              </div>

              {/* History Card */}
              <div
                onClick={() => navigate("/historia")}
                className="bg-white rounded-lg shadow-lg p-6 cursor-pointer hover:shadow-xl transition-all duration-200 transform hover:scale-105 border-2 border-blue-200"
              >
                <div className="flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                  <BookOpen className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">História da Cidade</h3>
                <p className="text-gray-600 mb-4">
                  Conheça a história e patrimônio de Acopiara
                </p>
                <Button className="w-full bg-blue-500 hover:bg-blue-600">Ler História</Button>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Right Sidebar Navigation */}
      <aside className="w-24 bg-white border-l-2 border-blue-200 shadow-lg flex flex-col items-center py-8 gap-8">
        <div
          onClick={() => navigate("/")}
          className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center text-white cursor-pointer hover:bg-blue-600 transition-all duration-200 transform hover:scale-110 shadow-lg"
          title="Home"
        >
          <span className="text-2xl">🏠</span>
        </div>

        <div
          onClick={() => navigate("/mapa")}
          className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 cursor-pointer hover:bg-blue-200 transition-all duration-200 transform hover:scale-110 shadow-lg"
          title="Mapa"
        >
          <Map className="w-8 h-8" />
        </div>

        <div
          onClick={() => navigate("/eventos")}
          className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600 cursor-pointer hover:bg-green-200 transition-all duration-200 transform hover:scale-110 shadow-lg"
          title="Eventos"
        >
          <Calendar className="w-8 h-8" />
        </div>

        <div
          onClick={() => navigate("/historia")}
          className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 cursor-pointer hover:bg-blue-200 transition-all duration-200 transform hover:scale-110 shadow-lg"
          title="História"
        >
          <BookOpen className="w-8 h-8" />
        </div>

        <div className="mt-auto">
          <div
            onClick={handleLogout}
            className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center text-red-600 cursor-pointer hover:bg-red-200 transition-all duration-200 transform hover:scale-110 shadow-lg"
            title="Sair"
          >
            <LogOut className="w-8 h-8" />
          </div>
        </div>
      </aside>
    </div>
  );
}
