import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLocation } from "wouter";
import { useEffect, useState } from "react";
import { Loader2, BookOpen } from "lucide-react";
import { trpc } from "@/lib/trpc";

interface HistoryEntry {
  id: number;
  title: string;
  content: string;
  year?: string;
  imageUrl?: string;
}

export default function HistoryPage() {
  const { isAuthenticated, loading } = useAuth();
  const [, navigate] = useLocation();
  
  const [historyEntries, setHistoryEntries] = useState<HistoryEntry[]>([]);
  const [selectedEntry, setSelectedEntry] = useState<HistoryEntry | null>(null);

  const { data: historyData, isLoading: historyLoading } = trpc.cityHistory.list.useQuery();

  useEffect(() => {
    if (!isAuthenticated && !loading) {
      navigate("/login");
    }
  }, [isAuthenticated, loading, navigate]);

  useEffect(() => {
    if (historyData) {
      setHistoryEntries(historyData as HistoryEntry[]);
    }
  }, [historyData]);

  // Initialize with default history if no data
  useEffect(() => {
    if (historyEntries.length === 0 && !historyLoading) {
      setHistoryEntries([
        {
          id: 1,
          title: "Fundacao de Acopiara",
          year: "1921",
          content: "Acopiara eh um municipio brasileiro do estado do Ceara, localizado na regiao Centro-Sul do estado. O Municipio foi criado, desmembrando-se do entao distrito de Iguatu, pela Lei no 1875, de 28 de setembro de 1921, com sede nucleo de Lages, entao elevado a vila, e inaugurou-se a 14 de janeiro de 1922.",
        },
        {
          id: 2,
          title: "Elevacao a Cidade",
          year: "1938",
          content: "A sede foi elevada a categoria de cidade, em virtude do Dec. no 448, de 20 de dezembro de 1938. Este foi um momento importante na historia de Acopiara, marcando seu desenvolvimento e importancia regional.",
        },
        {
          id: 3,
          title: "Desenvolvimento Economico",
          year: "Seculo XX",
          content: "Ao longo do seculo XX, Acopiara desenvolveu-se como um importante centro comercial e agricola da regiao Centro-Sul do Ceara, com destaque para a producao de algodao e outras culturas.",
        },
      ]);
    }
  }, [historyEntries.length, historyLoading]);

  if (loading || historyLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-green-50">
        <Loader2 className="animate-spin w-12 h-12 text-blue-600" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex">
      <div className="flex-1 p-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <h1 className="text-4xl font-bold text-gray-800 flex items-center gap-3 mb-4">
              <BookOpen className="w-10 h-10 text-blue-600" />
              Historia de Acopiara
            </h1>
            <p className="text-lg text-gray-600">
              Descubra a rica historia e patrimonio cultural de nossa cidade
            </p>
          </div>

          <div className="space-y-6">
            {historyEntries.length === 0 ? (
              <Card className="border-2 border-blue-200 bg-blue-50 p-8 text-center">
                <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">Nenhuma entrada historica disponivel</p>
              </Card>
            ) : (
              historyEntries.map((entry, index) => (
                <Card
                  key={entry.id}
                  className="border-2 border-blue-200 hover:border-blue-500 transition-all duration-200 cursor-pointer hover:shadow-lg"
                  onClick={() => setSelectedEntry(entry)}
                >
                  <CardHeader className="bg-gradient-to-r from-blue-100 to-blue-50 pb-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-2xl text-gray-800">{entry.title}</CardTitle>
                        {entry.year && (
                          <p className="text-sm text-blue-600 font-semibold mt-2">Ano: {entry.year}</p>
                        )}
                      </div>
                      <div className="flex items-center justify-center w-12 h-12 bg-blue-200 rounded-full text-blue-600 font-bold text-lg">
                        {index + 1}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-4">
                    <p className="text-gray-700 line-clamp-3">{entry.content}</p>
                    <Button
                      variant="outline"
                      className="mt-4 border-blue-300 text-blue-600 hover:bg-blue-50"
                    >
                      Ler Mais
                    </Button>
                  </CardContent>
                </Card>
              ))
            )}
          </div>

          {/* Timeline visualization */}
          <div className="mt-12 pt-8 border-t-2 border-blue-200">
            <h2 className="text-2xl font-bold text-gray-800 mb-8">Linha do Tempo</h2>
            <div className="relative">
              {historyEntries.map((entry, index) => (
                <div key={entry.id} className="mb-8 flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-4 h-4 bg-blue-600 rounded-full"></div>
                    {index < historyEntries.length - 1 && (
                      <div className="w-1 h-16 bg-blue-200 mt-2"></div>
                    )}
                  </div>
                  <div className="pb-4">
                    <p className="text-sm font-semibold text-blue-600">{entry.year || "Data desconhecida"}</p>
                    <p className="text-lg font-bold text-gray-800">{entry.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {selectedEntry && (
        <aside className="w-96 bg-white border-l-2 border-blue-200 shadow-lg flex flex-col p-6 overflow-y-auto">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-blue-600">Detalhes</h2>
            <button
              onClick={() => setSelectedEntry(null)}
              className="text-gray-500 hover:text-gray-700 text-2xl"
            >
              ×
            </button>
          </div>

          <Card className="border-2 border-blue-500 bg-blue-50">
            <CardHeader>
              <CardTitle className="text-xl">{selectedEntry.title}</CardTitle>
              {selectedEntry.year && (
                <p className="text-sm text-blue-600 font-semibold mt-2">Ano: {selectedEntry.year}</p>
              )}
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-gray-600 font-semibold mb-2">CONTEUDO</p>
                <p className="text-gray-700 leading-relaxed">{selectedEntry.content}</p>
              </div>

              {selectedEntry.imageUrl && (
                <div>
                  <p className="text-sm text-gray-600 font-semibold mb-2">IMAGEM</p>
                  <img
                    src={selectedEntry.imageUrl}
                    alt={selectedEntry.title}
                    className="w-full h-auto rounded-lg"
                  />
                </div>
              )}
            </CardContent>
          </Card>
        </aside>
      )}
    </div>
  );
}
