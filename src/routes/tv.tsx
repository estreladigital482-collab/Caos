import { createFileRoute } from "@tanstack/react-router";
import {
  MessageCircle, Folder, Brain, Zap, Layers, Crosshair, Globe, Sliders,
  ChevronUp, ChevronDown, ChevronLeft, ChevronRight,
} from "lucide-react";
import { Orb } from "@/components/Orb";
import { ViewSwitcher } from "@/components/ViewSwitcher";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/tv")({
  head: () => ({
    meta: [
      { title: "Caos — TV" },
      { name: "description", content: "Caos on the big screen: pick a mode with your remote." },
    ],
  }),
  component: TvView,
});

const tiles = [
  { icon: MessageCircle, label: "Chat", desc: "Converse e obtenha respostas inteligentes", active: true },
  { icon: Folder, label: "Projetos", desc: "Organize e gerencie seus projetos" },
  { icon: Brain, label: "Memória", desc: "Acesse e gerencie seu conhecimento" },
  { icon: Zap, label: "Automações", desc: "Crie fluxos e rotinas automatizadas" },
  { icon: Layers, label: "Plataformas", desc: "Conecte e gerencie suas plataformas" },
  { icon: Crosshair, label: "Operações", desc: "Execute e monitore suas operações" },
];

function TvView() {
  return (
    <div className="min-h-screen w-full bg-background text-foreground">
      <ViewSwitcher />
      <div className="mx-auto flex min-h-screen w-full max-w-[1700px] flex-col px-12 pt-20 pb-6">
        {/* Header */}
        <header className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <Orb className="h-12 w-12" />
            <span className="text-3xl font-semibold tracking-tight">Caos</span>
          </div>
          <div className="flex items-center gap-3 rounded-2xl border border-border bg-card/40 px-5 py-3">
            <StatusItem icon={Globe} label="Sincronizado" desc="Tudo em dia" dot="bg-mint" />
            <Divider />
            <StatusItem icon={Sliders} label="Modo Manual" desc="Você no controle" dot="bg-primary" />
            <Divider />
            <StatusItem icon={Brain} label="Memória ativa" desc="Contexto carregado" dot="bg-violet" />
          </div>
        </header>

        {/* Body */}
        <div className="mt-12 grid flex-1 grid-cols-[1fr_1.2fr] items-center gap-12">
          {/* Hero */}
          <div className="flex flex-col items-start">
            <Orb className="h-[420px] w-[420px] animate-float" />
            <h1 className="mt-6 text-6xl font-semibold tracking-tight">Bem-vindo ao Caos</h1>
            <p className="mt-3 text-lg text-muted-foreground">Escolha um modo para continuar</p>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-3 gap-5">
            {tiles.map((t) => (
              <button
                key={t.label}
                className={cn(
                  "group relative flex aspect-square flex-col items-center justify-center rounded-2xl border bg-card/40 p-6 text-center transition-all",
                  t.active
                    ? "border-primary/60 bg-primary/5 shadow-glow"
                    : "border-border hover:border-primary/30 hover:bg-card/70",
                )}
              >
                <t.icon className="h-10 w-10 text-foreground" />
                <div className="mt-4 text-xl font-semibold">{t.label}</div>
                <div className="mt-2 text-sm leading-tight text-muted-foreground">{t.desc}</div>
                <div className="absolute bottom-4 grid h-7 w-7 place-items-center rounded-full border border-border text-muted-foreground">
                  <ChevronRight className="h-3.5 w-3.5" />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-10 flex items-center justify-between rounded-2xl border border-border bg-card/40 px-6 py-4">
          <div className="flex items-center gap-6">
            <RemotePad />
            <span className="text-sm text-muted-foreground">Use as setas para navegar</span>
            <Divider />
            <span className="text-sm text-muted-foreground">
              Pressione <span className="font-semibold text-primary">OK</span> para abrir
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Orb className="h-10 w-10" glow={false} />
            <div>
              <div className="text-sm font-semibold">Caos está pronto para ajudar.</div>
              <div className="text-xs text-muted-foreground">O centro está sempre o chat.</div>
            </div>
            <span className="ml-2 h-2 w-2 rounded-full bg-mint" />
          </div>
        </footer>
      </div>
    </div>
  );
}

function StatusItem({
  icon: Icon, label, desc, dot,
}: { icon: typeof Globe; label: string; desc: string; dot: string }) {
  return (
    <div className="flex items-center gap-3 px-2">
      <div className="relative">
        <Icon className="h-5 w-5 text-muted-foreground" />
        <span className={`absolute -bottom-0.5 -right-1 h-1.5 w-1.5 rounded-full ${dot}`} />
      </div>
      <div className="flex flex-col leading-tight">
        <span className="text-sm font-medium">{label}</span>
        <span className="text-[11px] text-muted-foreground">{desc}</span>
      </div>
    </div>
  );
}

function Divider() {
  return <span className="h-8 w-px bg-border" />;
}

function RemotePad() {
  return (
    <div className="relative grid h-16 w-16 place-items-center rounded-full border border-border bg-card">
      <ChevronUp className="absolute top-1.5 h-3 w-3 text-muted-foreground" />
      <ChevronDown className="absolute bottom-1.5 h-3 w-3 text-muted-foreground" />
      <ChevronLeft className="absolute left-1.5 h-3 w-3 text-muted-foreground" />
      <ChevronRight className="absolute right-1.5 h-3 w-3 text-muted-foreground" />
      <span className="text-[10px] font-semibold text-primary">OK</span>
    </div>
  );
}
