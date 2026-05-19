import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { AppHeader } from "@/components/AppHeader";
import { BottomNav } from "@/components/BottomNav";
import { Icon } from "@/components/Icon";

export const Route = createFileRoute("/chatbot")({
  head: () => ({
    meta: [
      { title: "Faro UNRaf — Chatbot del estudiante" },
      {
        name: "description",
        content:
          "Chateá con Faro y registrá tu nivel de confianza académica de forma anónima.",
      },
      { property: "og:title", content: "Faro UNRaf — Chatbot" },
      {
        property: "og:description",
        content: "Orientación académica anónima en tiempo real.",
      },
    ],
  }),
  component: StudentChat,
});

type Msg = { role: "ai" | "user"; text: string };

function StudentChat() {
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "ai",
      text: "Hola, soy Faro. Estoy aquí para orientarte en tu trayectoria académica. ¿En qué puedo ayudarte hoy?",
    },
    { role: "user", text: "¿Cómo puedo ver mis correlativas?" },
    {
      role: "ai",
      text: "Podés consultar las correlativas en el plan de estudio dentro del SIU Guaraní o en la web de UNRaf bajo la sección de tu carrera.",
    },
  ]);
  const [input, setInput] = useState("");
  const [confidence, setConfidence] = useState(50);
  const [saved, setSaved] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const send = () => {
    const text = input.trim();
    if (!text) return;
    setMessages((m) => [...m, { role: "user", text }]);
    setInput("");
    setTimeout(() => {
      setMessages((m) => [
        ...m,
        {
          role: "ai",
          text: "Recibí tu mensaje. Estoy procesando la mejor respuesta académica para vos.",
        },
      ]);
    }, 900);
  };

  const save = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="min-h-screen bg-surface pb-32 md:pb-12">
      <AppHeader anonymousId="225" />

      <main className="pt-24 px-4 md:px-20 max-w-2xl mx-auto flex flex-col gap-6">
        <section>
          <p className="text-on-surface-variant">
            Tu identificador anónimo:{" "}
            <span className="font-bold text-primary">#225</span>
          </p>
        </section>

        {/* Chat */}
        <section className="flex flex-col h-[460px] rounded-2xl overflow-hidden border border-outline-variant/60 card-shadow bg-white/70 backdrop-blur">
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-4 flex flex-col gap-3 bg-white/40"
            style={{ scrollbarWidth: "thin" }}
          >
            {messages.map((m, i) => (
              <div
                key={i}
                className={
                  "max-w-[85%] px-4 py-3 text-[15px] leading-relaxed animate-in fade-in slide-in-from-bottom-1 duration-300 " +
                  (m.role === "ai"
                    ? "self-start bg-surface-container-highest text-on-surface-variant rounded-2xl rounded-tl-sm"
                    : "self-end bg-primary text-on-primary rounded-2xl rounded-tr-sm shadow-sm")
                }
              >
                {m.text}
              </div>
            ))}
          </div>
          <div className="p-3 border-t border-outline-variant/60 bg-white flex items-center gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Escribe un mensaje..."
              className="flex-1 bg-surface-container-low rounded-full px-4 py-2.5 outline-none focus:ring-2 focus:ring-secondary text-[15px] transition-all"
            />
            <button
              onClick={send}
              aria-label="Enviar"
              className="w-11 h-11 grid place-items-center bg-primary text-on-primary rounded-full active:scale-90 transition-transform shadow-md hover:bg-primary-container"
            >
              <Icon name="send" />
            </button>
          </div>
        </section>

        {/* Confianza */}
        <section className="rounded-2xl border border-outline-variant/60 card-shadow bg-white/70 backdrop-blur p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-[20px] font-bold text-primary">
              <Icon name="monitoring" filled className="text-secondary" />
              Nivel de Confianza
            </h2>
            <div className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-sm font-bold">
              {confidence}%
            </div>
          </div>
          <p className="text-on-surface-variant">
            ¿Qué tan seguro te sentís con tu progreso académico actual?
          </p>

          <div className="relative py-2">
            <input
              type="range"
              min={1}
              max={100}
              value={confidence}
              onChange={(e) => setConfidence(Number(e.target.value))}
              className="w-full h-2 bg-surface-container-high rounded-lg appearance-none cursor-pointer accent-secondary"
              style={{
                background: `linear-gradient(to right, var(--secondary) 0%, var(--secondary) ${confidence}%, var(--surface-container-high) ${confidence}%, var(--surface-container-high) 100%)`,
              }}
            />
            <div className="flex justify-between mt-2 px-1 text-[12px] font-semibold text-outline tracking-wide">
              <span>Bajo</span>
              <span>Alto</span>
            </div>
          </div>

          <p className="text-center text-[13px] font-semibold text-secondary">
            Nivel actual: <span className="font-bold">{confidence}</span>
          </p>

          <button
            onClick={save}
            className="w-full py-4 bg-primary text-on-primary rounded-xl font-bold flex items-center justify-center gap-2 shadow-md hover:bg-primary-container active:scale-[0.98] transition-all"
          >
            <Icon name={saved ? "check_circle" : "save"} filled={saved} />
            {saved ? "RESPUESTA GUARDADA" : "GUARDAR RESPUESTA"}
          </button>
        </section>

        <section className="text-center py-6">
          <p className="italic text-on-surface-variant/80">
            "La educación es el encendido de una llama, no el llenado de un recipiente."
          </p>
        </section>
      </main>

      <BottomNav />
    </div>
  );
}