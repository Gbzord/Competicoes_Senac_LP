import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function ModuloFlorista() {
  const modulos = [
    // ===== DIA 1 =====
    {
      id: "A",
      title: "Arranjo com Plantas",
      duration: "09h30 – 11h",
      objective:
        "Criar um arranjo com plantas destinado à decoração do hall do hotel, garantindo durabilidade mínima de 15 dias.",
      activities: [
        "Utilização de técnicas de plantio aliadas à criatividade.",
        "Composição estética e harmônica voltada à ambientação de espaços internos.",
      ],
      deliveries: ["Arranjo de plantas finalizado e apresentado."]
    },
    {
      id: "B",
      title: "Arranjo com Flores",
      duration: "13h40 – 15h",
      objective:
        "Elaborar um arranjo floral para a mesa de buffet de um restaurante, explorando formas, cores e harmonia.",
      activities: [
        "Uso de diferentes tipos de flores e técnicas florais variadas.",
        "Composição criativa e proporcional para ambiente gastronômico.",
      ],
      deliveries: ["Arranjo floral finalizado e avaliado pela banca."]
    },
    {
      id: "C",
      title: "Buquê de Flores",
      duration: "15h55 – 17h05",
      objective:
        "Desenvolver um buquê de flores destinado à comercialização em loja física ou virtual.",
      activities: [
        "Criação de buquê com apelo comercial e valor estético.",
        "Foco em despertar no público a sensação de presente ideal.",
      ],
      deliveries: ["Buquê pronto para exposição e avaliação estética."]
    },

    // ===== DIA 2 =====
    {
      id: "D",
      title: "Design para Noiva",
      duration: "09h25 – 10h55",
      objective:
        "Criar um buquê de noiva exclusivo e harmonioso, considerando o cenário, o vestido e o horário da cerimônia.",
      activities: [
        "Análise de fotografia da noiva e do local do casamento.",
        "Planejamento estético do buquê conforme estilo da cerimônia.",
      ],
      deliveries: ["Buquê de noiva finalizado e apresentado."]
    },
    {
      id: "E",
      title: "Prova Surpresa",
      duration: "13h15 – 14h25",
      objective:
        "Desenvolver uma composição floral surpresa com base em materiais e tema revelados no momento da prova.",
      activities: [
        "Criação livre sob pressão, simulando pedido inesperado de cliente.",
        "Uso criativo de flores e acessórios fornecidos no momento.",
      ],
      deliveries: ["Arranjo floral surpresa entregue no prazo."]
    },
    {
      id: "F",
      title: "Guirlanda de Natal",
      duration: "16h – 18h",
      objective:
        "Criar uma guirlanda natalina inspirada no tema 'Atitude Sustentável', refletindo criatividade e consciência ambiental.",
      activities: [
        "Planejamento e montagem da guirlanda com materiais naturais e recicláveis.",
        "Equilíbrio entre estética, originalidade e sustentabilidade.",
      ],
      deliveries: ["Guirlanda natalina finalizada e exposta."]
    },

    // ===== DIA 3 =====
    {
      id: "G",
      title: "Design para Noiva",
      duration: "09h25 – 10h55",
      objective:
        "Recriar um buquê de noiva exclusivo, considerando novamente cenário, vestido e horário da cerimônia.",
      activities: [
        "Aplicação das mesmas técnicas de design floral com ajustes de criatividade.",
        "Foco em harmonia, leveza e acabamento fino.",
      ],
      deliveries: ["Buquê de noiva recriado e apresentado."]
    },
    {
      id: "H",
      title: "Prova Surpresa",
      duration: "13h15 – 14h25",
      objective:
        "Desenvolver nova composição floral surpresa com base em materiais e tema revelados na hora.",
      activities: [
        "Execução sob tempo reduzido, priorizando originalidade.",
        "Aplicação de técnicas florais em tempo real.",
      ],
      deliveries: ["Composição floral entregue dentro do prazo."]
    },
    {
      id: "I",
      title: "Guirlanda de Natal",
      duration: "16h – 18h",
      objective:
        "Produzir guirlanda natalina criativa com conceito sustentável e harmônico.",
      activities: [
        "Uso de materiais recicláveis e naturais com design original.",
        "Integração entre estética e responsabilidade ambiental.",
      ],
      deliveries: ["Guirlanda concluída e apresentada para avaliação."]
    },
  ];

  const dias = [
    { dia: "Dia 1", modulos: modulos.slice(0, 3) },
    { dia: "Dia 2", modulos: modulos.slice(3, 6) },
    { dia: "Dia 3", modulos: modulos.slice(6, 9) },
  ];

  return (
    <section className="flex flex-col gap-10">
      <div className="flex flex-col gap-3">
        <p className="text-center text-muted-foreground">
          Atividades práticas e criativas desenvolvidas durante os três dias de prova.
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
                  {m.objective && (
                    <div>
                      <p className="font-medium">Objetivo</p>
                      <p className="text-balance">{m.objective}</p>
                    </div>
                  )}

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
