"use client";

import { PipelineDashboard } from "@/components/monitoring/PipelineDashboard";
import { MainShell } from "@/components/layout/MainShell";
import Loading from "@/components/Loading";
import { useAuth } from "@/app/hooks/user/auth/useAuth";
import { hasUserPermission } from "@/app/hooks/user/auth/permissions";
import { ShieldAlert } from "lucide-react";

// A rota é protegida pelo middleware (cookie de sessão) e o endpoint exige
// `user_management` no robo-api. A checagem aqui não é a barreira — é para não
// mostrar uma tela que só renderizaria um 403 a quem não tem a permissão.
export default function MonitoramentoPage() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <MainShell>
        <Loading message="Carregando monitoramento..." />
      </MainShell>
    );
  }

  if (!hasUserPermission(user, "user_management")) {
    return (
      <MainShell>
        <div className="flex h-full flex-col items-center justify-center gap-3 p-8">
          <ShieldAlert className="h-8 w-8 text-muted-foreground" />
          <p className="text-sm font-medium text-foreground">Acesso restrito</p>
          <p className="max-w-sm text-center text-xs text-muted-foreground">
            O monitoramento do robô está disponível apenas para administradores.
          </p>
        </div>
      </MainShell>
    );
  }

  return (
    <MainShell>
      <div className="p-4 sm:p-6 lg:p-8">
        <PipelineDashboard />
      </div>
    </MainShell>
  );
}
