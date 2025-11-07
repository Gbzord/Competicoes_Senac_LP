import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function ModuloServicoRestaurante() {
  const modulos = [
    // ===== DIA 1 =====
    {
      id: "A",
      title: "Barista — Café de Especialidade",
      duration: "9h05",
      activities: [
        "Preparo de café com uísque, licor ou cachaça.",
      ],
      deliveries: ["Serviço de bebida quente com técnica de barismo aplicada."]
    },
    {
      id: "B",
      title: "Barista — Café de Criação",
      duration: "10h10",
      activities: [
        "Elaborar receita de coquetel à base de café utilizando ingredientes-surpresa.",
      ],
      deliveries: ["Criação autoral com apresentação estética."]
    },
    {
      id: "C",
      title: "Barista — Cafés Clássicos",
      duration: "11h05",
      activities: [
        "Preparar e servir cafés espresso, cappuccino, flat white, americano, iced coffee e dóppio.",
      ],
      deliveries: ["Degustação e avaliação sensorial."]
    },
    {
      id: "D",
      title: "Bar — Assiette de Frutas e Serviço de Espumante",
      duration: "8h40 – 11h50",
      activities: [
        "Seleção e apresentação de frutas frescas (assiette).",
        "Apresentação de tarefa surpresa.",
        "Abertura e serviço de espumante com canapés variados.",
        "Demonstração do preparo de mocktail sem álcool.",
        "Execução de coquetéis clássicos da IBA (Internacional Bartender Association)."
      ],
      deliveries: ["Execução técnica completa e serviço de bebidas."]
    },
    {
      id: "E",
      title: "Restaurante Fino — Montagem e Atendimento",
      duration: "9h40 – 13h",
      activities: [
        "Montagem de mesa em restaurante fino.",
        "Apresentação de tarefa surpresa.",
        "Atendimento ao cliente com serviço de alimentos e bebidas."
      ],
      deliveries: ["Simulação de serviço de restaurante completo."]
    },
    {
      id: "F",
      title: "Barista — Sessão da Tarde",
      duration: "13h45 – 15h55",
      activities: [
        "Repetição prática das provas de café de especialidade, criação e cafés clássicos.",
        "Utilização de ingredientes-surpresa."
      ],
      deliveries: ["Apresentação técnica e criativa das bebidas."]
    },
    {
      id: "G",
      title: "Bar — Sessão da Tarde",
      duration: "13h50 – 17h20",
      activities: [
        "Execução de assiette de frutas e tarefa surpresa.",
        "Serviço de espumante e canapés variados.",
        "Demonstração de mocktail sem álcool e coquetéis clássicos."
      ],
      deliveries: ["Apresentação e avaliação técnica completa."]
    },

    // ===== DIA 2 =====
    {
      id: "H",
      title: "Barista — Técnica Surpresa e Cafés",
      duration: "8h45 – 11h05",
      activities: [
        "Apresentação de técnica de trabalho surpresa.",
        "Preparo de café de especialidade com uísque, licor ou cachaça.",
        "Criação de coquetel à base de café.",
        "Serviço de cafés clássicos."
      ],
      deliveries: ["Apresentação prática completa e registro técnico."]
    },
    {
      id: "I",
      title: "Bar — Serviço Completo",
      duration: "9h05 – 11h50",
      activities: [
        "Assiette de frutas com corte e disposição harmônica.",
        "Apresentação de tarefa surpresa.",
        "Serviço de espumante e canapés variados.",
        "Demonstração de mocktail e coquetéis clássicos IBA."
      ],
      deliveries: ["Execução de serviço e demonstração completa."]
    },
    {
      id: "J",
      title: "Restaurante Fino — Atendimento ao Cliente",
      duration: "9h40 – 13h",
      activities: [
        "Montagem de mesa em restaurante fino.",
        "Apresentação de tarefa surpresa.",
        "Atendimento ao cliente com serviço de alimentos e bebidas."
      ],
      deliveries: ["Serviço completo de restaurante fino."]
    },
    {
      id: "K",
      title: "Barista — Sessão da Tarde",
      duration: "13h50 – 15h40",
      activities: [
        "Café de especialidade, café de criação e cafés clássicos.",
        "Uso de ingredientes-surpresa e técnicas avançadas."
      ],
      deliveries: ["Apresentação prática e degustação."]
    },
    {
      id: "L",
      title: "Bar — Sessão da Tarde",
      duration: "13h50 – 17h20",
      activities: [
        "Assiette de frutas, tarefa surpresa e serviço de espumante.",
        "Mocktail e coquetéis clássicos da IBA."
      ],
      deliveries: ["Demonstração e serviço técnico de bar."]
    },

    // ===== DIA 3 =====
    {
      id: "M",
      title: "Restaurante Casual — Manhã",
      duration: "8h50 – 11h10",
      activities: [
        "Montagem de mesa box com estilo e praticidade.",
        "Demonstração de técnicas de dobra de guardanapos.",
        "Montagem de mesa em restaurante casual.",
        "Atendimento ao cliente com serviço de alimentos e bebidas."
      ],
      deliveries: ["Apresentação de serviço completo no restaurante casual."]
    },
    {
      id: "N",
      title: "Restaurante Casual — Tarde",
      duration: "14h45 – 16h45",
      activities: [
        "Montagem de mesa box com estilo e praticidade.",
        "Técnicas de dobra de guardanapos.",
        "Atendimento e serviço de alimentos e bebidas."
      ],
      deliveries: ["Simulação prática de atendimento de restaurante casual."]
    },
  ];

  const dias = [
    { dia: "Dia 1", modulos: modulos.slice(0, 7) },
    { dia: "Dia 2", modulos: modulos.slice(7, 12) },
    { dia: "Dia 3", modulos: modulos.slice(12, 14) },
  ];

  return (
    <section className="flex flex-col gap-10">
      <div className="flex flex-col gap-3">
        <p className="text-center text-muted-foreground">
          Atividades práticas e técnicas realizadas nos três dias de prova.
        </p>
      </div>

      {dias.map((dia, i) => (
        <div key={i} className="space-y-4">
          <h4 className="text-lg font-semibold text-primary">{dia.dia}</h4>
          <Accordion type="single" collapsible className="w-full">
            {dia.modulos.map((m) => (
              <AccordionItem value={m.id + i} key={m.id + i}>
                <AccordionTrigger>
                  <span className="flex items-center gap-3">
                    <span className="inline-flex rounded-full border px-2 py-0.5 text-xs">
                      {m.duration}
                    </span>
                    {m.title}
                  </span>
                </AccordionTrigger>

                <AccordionContent className="flex flex-col gap-4">
                  {m.activities?.length ? (
                    <div>
                      <p className="font-medium">Atividades</p>
                      <ul className="list-disc pl-6 space-y-1">
                        {m.activities.map((it, idx) => (
                          <li key={idx}>{it}</li>
                        ))}
                      </ul>
                    </div>
                  ) : null}

                  {m.deliveries?.length ? (
                    <div>
                      <p className="font-medium">Entregas</p>
                      <ul className="list-disc pl-6 space-y-1">
                        {m.deliveries.map((it, idx) => (
                          <li key={idx}>{it}</li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      ))}
    </section>
  );
}
