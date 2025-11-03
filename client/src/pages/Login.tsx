import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { APP_LOGO, APP_TITLE, getLoginUrl } from "@/const";
import { useEffect } from "react";
import { useLocation } from "wouter";

export default function Login() {
  const { isAuthenticated } = useAuth();
  const [, navigate] = useLocation();

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/");
    }
  }, [isAuthenticated, navigate]);

  const loginUrl = getLoginUrl();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-green-50 p-4">
      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {/* Left side - Illustration */}
        <div className="hidden md:flex justify-center">
          <img
            src="/login-map-illustration.png"
            alt="Mapa de Acopiara"
            className="w-full max-w-md h-auto rounded-lg shadow-lg"
          />
        </div>

        {/* Right side - Login Form */}
        <div className="flex flex-col items-center justify-center">
          <Card className="w-full max-w-md border-2 border-blue-200 shadow-xl">
            <CardHeader className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-t-lg">
              <div className="flex items-center justify-center mb-4">
                <img
                  src={APP_LOGO}
                  alt={APP_TITLE}
                  className="w-16 h-16 rounded-full"
                />
              </div>
              <CardTitle className="text-center text-2xl">{APP_TITLE}</CardTitle>
              <CardDescription className="text-center text-blue-100">
                Bem-vindo à sua cidade virtual
              </CardDescription>
            </CardHeader>

            <CardContent className="pt-8">
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">
                    Explore Acopiara
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Descubra eventos, locações e a história da nossa cidade
                  </p>
                </div>

                <Button
                  onClick={() => {
                    window.location.href = loginUrl;
                  }}
                  className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold py-3 rounded-lg transition-all duration-200 transform hover:scale-105"
                >
                  Entrar com Manus
                </Button>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-white text-gray-500">ou</span>
                  </div>
                </div>

                <Button
                  onClick={() => {
                    window.location.href = loginUrl;
                  }}
                  variant="outline"
                  className="w-full border-2 border-green-500 text-green-600 hover:bg-green-50 font-semibold py-3 rounded-lg transition-all duration-200"
                >
                  Criar Conta
                </Button>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-xs text-gray-600 text-center">
                    Ao entrar, você concorda com nossos termos de serviço e política de privacidade
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Mobile illustration */}
          <div className="md:hidden mt-8 w-full max-w-md">
            <img
              src="/login-map-illustration.png"
              alt="Mapa de Acopiara"
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
