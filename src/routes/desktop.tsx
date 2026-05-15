import { createFileRoute } from "@tanstack/react-router";
import {
  Plus, MessageCircle, Folder, Brain, Zap, Users, Layers, Activity, Settings,
  Search, Bell, LogOut, Code2, Image as ImageIcon, AudioLines, Paperclip, Mic,
  Sliders, ArrowUp, ChevronDown, ChevronRight, Globe, Sparkles, BarChart3,
} from "lucide-react";
import { Orb } from "@/components/Orb";
import { ViewSwitcher } from "@/components/ViewSwitcher";
import avatarImg from "@/assets/avatar.png";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/desktop")({
  head: () => ({
    meta: [
      { title: "Caos — Desktop" },
      { name: "description", content: "Caos for desktop: a multi-pane workspace for an AI orb assistant." },
    ],
  }),
  component: DesktopView,
});

const navItems = [
  { icon: MessageCircle, label: "Chat", active: true },
  { icon: Folder, label: "Projetos" },
  { icon: Brain, label: "Memória" },
  { icon: Zap, label: "Automações" },
  { icon: Users, label: "Social" },
  { icon: Layers, label: "Plataformas" },
  { icon: Activity, label: "Operações" },
  { icon: Settings, label: "Configurações" },
];

const conversations = [
  { title: "Construindo o Caos", dot: true },
  { title: "Memória entre plataformas" },
  { title: "Social Growth Studio" },
  { title: "Repo Research" },
];

function DesktopView() {
  return (
    <div className="min-h-screen w-full bg-background text-foreground">
      <ViewSwitcher />
      <div className="grid h-screen grid-cols-[260px_1fr_340px]">
        {/* LEFT SIDEBAR */}
        <aside className="flex h-screen flex-col border-r border-sidebar-border bg-sidebar">
          <div className="flex items-center gap-2.5 px-5 pt-5 pb-4">
            <Orb className="h-10 w-10" />
            <span className="text-2xl font-semibold tracking-tight">Caos</span>
          </div>

          <div className="px-4">
            <button className="flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-card/60 px-4 py-2.5 text-sm font-medium hover:bg-accent">
              <Plus className="h-4 w-4" />
              Nova conversa
            </button>
          </div>

          <nav className="mt-5 flex flex-col gap-0.5 px-3">
            {navItems.map((it) => (
              <button
                key={it.label}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                  it.active
                    ? "bg-accent text-foreground border-l-2 border-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent/50",
                )}
              >
                <it.icon className="h-4 w-4" />
                {it.label}
              </button>
            ))}
          </nav>

          <div className="mt-6 px-5 text-xs uppercase tracking-wider text-muted-foreground">
            Conversas
          </div>
          <div className="mt-2 flex flex-col gap-0.5 px-3">
            {conversations.map((c) => (
              <button
                key={c.title}
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-accent/50"
              >
                <MessageCircle className="h-4 w-4" />
                <span className="truncate">{c.title}</span>
                {c.dot && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-primary" />}
              </button>
            ))}
            <button className="flex items-center justify-between rounded-lg px-3 py-2 text-xs text-muted-foreground hover:text-foreground">
              Ver todas
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="flex-1" />

          <div className="m-3 flex items-center gap-3 rounded-xl border border-border bg-card/60 p-3">
            <img
              src={avatarImg}
              alt="Founder"
              width={40}
              height={40}
              loading="lazy"
              className="h-10 w-10 rounded-full object-cover"
            />
            <div className="min-w-0 flex-1">
              <div className="text-sm font-semibold">Founder</div>
              <div className="text-[11px] text-muted-foreground">Plano Caos Pro ✦</div>
            </div>
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          </div>
        </aside>

        {/* CENTER */}
        <main className="flex h-screen flex-col">
          <header className="flex items-center justify-between border-b border-border px-8 py-4">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">Caos</span>
              <span className="rounded-md bg-primary/15 px-2 py-0.5 text-[11px] font-semibold text-primary">
                Pro
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button className="grid h-9 w-9 place-items-center rounded-lg text-muted-foreground hover:bg-accent">
                <Search className="h-4 w-4" />
              </button>
              <button className="relative grid h-9 w-9 place-items-center rounded-lg text-muted-foreground hover:bg-accent">
                <Bell className="h-4 w-4" />
                <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-primary" />
              </button>
              <button className="grid h-9 w-9 place-items-center rounded-lg text-muted-foreground hover:bg-accent">
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          </header>

          <div className="flex flex-1 flex-col items-center overflow-y-auto px-8 py-10">
            <Orb className="h-52 w-52 animate-float" />
            <h1 className="mt-4 text-center text-4xl font-semibold tracking-tight">
              Como posso te ajudar no Caos?
            </h1>
            <p className="mt-3 max-w-xl text-center text-sm text-muted-foreground">
              Converse normalmente. As ferramentas ficam ao redor,
              <br />mas o centro é sempre o chat.
            </p>

            <div className="mt-10 flex w-full max-w-2xl flex-col gap-4">
              <div className="flex items-start gap-3">
                <Orb className="h-9 w-9 shrink-0" glow={false} />
                <div>
                  <div className="text-sm font-semibold">Caos</div>
                  <div className="mt-1 max-w-md rounded-2xl rounded-tl-sm border border-border bg-card/60 px-4 py-3 text-sm">
                    Caos ativo. Posso conversar, organizar, criar, lembrar e preparar ações quando você pedir.
                  </div>
                </div>
              </div>

              <div className="flex items-start justify-end gap-3">
                <div className="text-right">
                  <div className="text-sm font-semibold text-primary">Você</div>
                  <div className="mt-1 max-w-md rounded-2xl rounded-tr-sm border border-border bg-card/60 px-4 py-3 text-sm">
                    Quero criar um post para TikTok Shop e organizar meus salvos do Instagram.
                  </div>
                </div>
                <img
                  src={avatarImg}
                  alt="You"
                  width={36}
                  height={36}
                  loading="lazy"
                  className="h-9 w-9 rounded-full object-cover"
                />
              </div>

              <div className="flex justify-center">
                <button className="grid h-7 w-7 place-items-center rounded-full border border-border text-muted-foreground hover:bg-accent">
                  <ChevronDown className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Composer */}
          <div className="border-t border-border px-8 py-5">
            <div className="mx-auto max-w-3xl">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                {[
                  { icon: MessageCircle, label: "Chat", active: true },
                  { icon: Code2, label: "Código" },
                  { icon: Folder, label: "Projetos" },
                  { icon: Brain, label: "Memória" },
                  { icon: ImageIcon, label: "Imagem" },
                  { icon: AudioLines, label: "Voz" },
                  { icon: Zap, label: "Automação" },
                ].map((p) => (
                  <button
                    key={p.label}
                    className={cn(
                      "flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs",
                      p.active
                        ? "border-primary/40 bg-primary/15 text-primary"
                        : "border-border bg-card/40 text-muted-foreground hover:text-foreground",
                    )}
                  >
                    <p.icon className="h-3.5 w-3.5" />
                    {p.label}
                  </button>
                ))}
              </div>

              <div className="rounded-2xl border border-border bg-card/60 p-3">
                <input
                  placeholder="Diga ou digite uma ordem…"
                  className="w-full bg-transparent px-2 py-2 text-sm placeholder:text-muted-foreground focus:outline-none"
                />
                <div className="flex items-center justify-between pt-2">
                  <div className="flex gap-1">
                    <button className="grid h-8 w-8 place-items-center rounded-lg text-muted-foreground hover:bg-accent">
                      <Paperclip className="h-4 w-4" />
                    </button>
                    <button className="grid h-8 w-8 place-items-center rounded-lg text-muted-foreground hover:bg-accent">
                      <Mic className="h-4 w-4" />
                    </button>
                    <button className="grid h-8 w-8 place-items-center rounded-lg text-muted-foreground hover:bg-accent">
                      <Sliders className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="flex items-center gap-3">
                    <Orb className="h-9 w-9" glow={false} />
                    <button className="grid h-9 w-9 place-items-center rounded-full bg-primary text-primary-foreground">
                      <ArrowUp className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* RIGHT PANEL */}
        <aside className="h-screen overflow-y-auto border-l border-border bg-sidebar/60 px-4 py-5">
          <Panel title="Estado do Caos" icon={Sparkles}>
            <div className="flex flex-col items-center py-3">
              <Orb className="h-28 w-28" />
              <div className="mt-2 text-sm text-muted-foreground">Sincronizado e pronto</div>
            </div>
            <div className="grid grid-cols-3 gap-2 pt-2">
              {[
                { label: "Foco", val: "Alto", color: "text-primary" },
                { label: "Energia", val: "Estável", color: "text-violet" },
                { label: "Contexto", val: "Ativo", color: "text-mint" },
              ].map((s) => (
                <div key={s.label} className="rounded-xl border border-border bg-card/40 p-3 text-center">
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{s.label}</div>
                  <div className={`mt-1 text-sm font-semibold ${s.color}`}>{s.val}</div>
                </div>
              ))}
            </div>
          </Panel>

          <Panel title="Ações planejadas" icon={Zap}>
            {[
              { label: "Criar rascunho de post", color: "bg-primary" },
              { label: "Organizar salvos", color: "bg-violet" },
              { label: "Preparar campanha", color: "bg-mint" },
            ].map((a) => (
              <div key={a.label} className="flex items-center justify-between rounded-lg px-3 py-2 hover:bg-accent/40">
                <span className="text-sm">{a.label}</span>
                <span className={`h-1.5 w-1.5 rounded-full ${a.color}`} />
              </div>
            ))}
            <SeeAll />
          </Panel>

          <Panel title="Memória recente" icon={Brain}>
            {[
              "Preferência por design preto e branco",
              "Objetivo: Caos multiplataforma",
              "Orb como presença viva",
            ].map((m) => (
              <div key={m} className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-accent/40">
                <Brain className="h-3.5 w-3.5 text-violet" />
                {m}
              </div>
            ))}
            <SeeAll />
          </Panel>

          <Panel title="Ferramentas" icon={Sparkles}>
            <div className="grid grid-cols-4 gap-2 pt-1">
              {[
                { icon: Globe, label: "Navegar" },
                { icon: Search, label: "Buscar" },
                { icon: Sparkles, label: "Gerar", active: true },
                { icon: BarChart3, label: "Analisar" },
              ].map((t) => (
                <button
                  key={t.label}
                  className={cn(
                    "flex flex-col items-center gap-1 rounded-xl p-2 text-[11px]",
                    t.active ? "text-primary" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  <t.icon className="h-4 w-4" />
                  {t.label}
                </button>
              ))}
            </div>
          </Panel>
        </aside>
      </div>
    </div>
  );
}

function Panel({
  title,
  icon: Icon,
  children,
}: {
  title: string;
  icon: typeof Sparkles;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-3 rounded-2xl border border-border bg-card/40 p-3">
      <header className="mb-2 flex items-center justify-between px-1">
        <div className="flex items-center gap-2 text-sm font-medium">
          <Icon className="h-4 w-4 text-primary" />
          {title}
        </div>
        <ChevronDown className="h-4 w-4 text-muted-foreground" />
      </header>
      <div className="flex flex-col gap-1">{children}</div>
    </section>
  );
}

function SeeAll() {
  return (
    <button className="mt-1 flex items-center justify-between rounded-lg px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground">
      Ver todas
      <ChevronRight className="h-3.5 w-3.5" />
    </button>
  );
}
