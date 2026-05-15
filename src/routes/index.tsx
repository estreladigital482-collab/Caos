import { createFileRoute } from "@tanstack/react-router";
import { ListChecks, Brain, AudioLines, Mic, ArrowUp, Home, Folder, User } from "lucide-react";
import { Orb } from "@/components/Orb";
import { ViewSwitcher } from "@/components/ViewSwitcher";
import avatarImg from "@/assets/avatar.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Caos — Mobile" },
      { name: "description", content: "Caos: converse, organize and act. Mobile experience." },
    ],
  }),
  component: MobileView,
});

function MobileView() {
  return (
    <div className="min-h-screen w-full bg-background text-foreground">
      <ViewSwitcher />

      {/* Phone frame */}
      <div className="mx-auto flex min-h-screen w-full max-w-[440px] flex-col px-5 pt-20 pb-6">
        {/* Header */}
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Orb className="h-9 w-9" />
            <h1 className="text-xl font-semibold tracking-tight">Caos</h1>
          </div>
          <img
            src={avatarImg}
            alt="Profile"
            width={36}
            height={36}
            loading="lazy"
            className="h-9 w-9 rounded-full object-cover ring-1 ring-border"
          />
        </header>

        {/* Hero orb */}
        <section className="mt-6 flex flex-col items-center text-center">
          <Orb className="h-56 w-56 animate-float" />
          <h2 className="mt-2 text-3xl font-semibold tracking-tight">Como posso ajudar?</h2>
          <p className="mt-2 max-w-[300px] text-sm text-muted-foreground">
            Converse normalmente. O Caos entende, organiza e age por você.
          </p>
        </section>

        {/* Conversation */}
        <section className="mt-8 space-y-4">
          <div className="flex items-start gap-3">
            <Orb className="h-9 w-9 shrink-0" glow={false} />
            <div className="flex flex-col gap-1.5">
              <span className="text-sm font-semibold">Caos</span>
              <div className="rounded-2xl rounded-tl-sm border border-border bg-card/60 px-4 py-3 text-sm">
                Posso organizar, criar e agir quando você pedir.
              </div>
            </div>
          </div>

          <div className="flex items-start justify-end gap-3">
            <div className="flex flex-col items-end gap-1.5">
              <span className="text-sm font-semibold text-primary">Você</span>
              <div className="max-w-[280px] rounded-2xl rounded-tr-sm border border-border bg-card/60 px-4 py-3 text-sm">
                Quero organizar meus projetos e criar um post.
              </div>
            </div>
            <img
              src={avatarImg}
              alt="You"
              width={36}
              height={36}
              loading="lazy"
              className="h-9 w-9 rounded-full object-cover ring-1 ring-border"
            />
          </div>
        </section>

        {/* Action cards */}
        <section className="mt-8 grid grid-cols-3 gap-3">
          {[
            { icon: ListChecks, title: "Ações", desc: "Ver e gerenciar tarefas", color: "text-primary" },
            { icon: Brain, title: "Memória", desc: "Relembrar e aproveitar tudo", color: "text-violet" },
            { icon: AudioLines, title: "Modo Voz", desc: "Fale e deixe o Caos agir", color: "text-mint" },
          ].map((c) => (
            <div
              key={c.title}
              className="flex flex-col rounded-2xl border border-border bg-card/40 p-3"
            >
              <c.icon className={`h-5 w-5 ${c.color}`} />
              <div className="mt-3 text-sm font-semibold">{c.title}</div>
              <div className="mt-1 text-[11px] leading-tight text-muted-foreground">{c.desc}</div>
            </div>
          ))}
        </section>

        <div className="flex-1" />

        {/* Composer */}
        <div className="mt-6 flex items-center gap-2 rounded-full border border-border bg-card/60 py-2 pl-5 pr-2">
          <input
            placeholder="Diga ou digite uma ordem…"
            className="flex-1 bg-transparent text-sm placeholder:text-muted-foreground focus:outline-none"
          />
          <button className="grid h-9 w-9 place-items-center rounded-full bg-primary text-primary-foreground animate-pulse-ring">
            <Mic className="h-4 w-4" />
          </button>
          <button className="grid h-9 w-9 place-items-center rounded-full bg-secondary text-foreground">
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>

        {/* Bottom nav */}
        <nav className="mt-6 flex items-end justify-between border-t border-border pt-3">
          {[
            { icon: Home, label: "Início" },
            { icon: Folder, label: "Projetos" },
            { center: true, label: "Orb" },
            { icon: Brain, label: "Memória" },
            { icon: User, label: "Perfil" },
          ].map((n, i) =>
            n.center ? (
              <div key={i} className="flex flex-col items-center -mt-8">
                <div className="grid h-14 w-14 place-items-center rounded-full border-2 border-primary bg-card shadow-glow">
                  <Orb className="h-10 w-10" glow={false} />
                </div>
                <span className="mt-1 text-[10px] text-muted-foreground">{n.label}</span>
              </div>
            ) : (
              <button key={i} className="flex flex-col items-center gap-1 text-muted-foreground">
                {n.icon && <n.icon className="h-5 w-5" />}
                <span className="text-[10px]">{n.label}</span>
              </button>
            ),
          )}
        </nav>
      </div>
    </div>
  );
}
