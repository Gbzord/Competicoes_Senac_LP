import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function ModuloEstetica() {
  const modulos = [
    // DIA 1
    {
      id: "A",
      title: "Módulo A — Unhas Decoradas e Extensão de Cílios",
      duration: "3h",
      objective:
        "Aplicar técnicas de embelezamento com foco em unhas decoradas e extensão de cílios fio a fio, utilizando materiais com precisão e criatividade.",
      activities: [
        "Unhas decoradas e extensão de cílios fio a fio.",
        "Tema: Equipe de dança do Show Floresta Urbana.",
        "Caixa surpresa de materiais."
      ],
      deliveries: ["Execução prática do procedimento estético."]
    },
    {
      id: "B",
      title: "Módulo B — Maquiagem Cênica e Esmaltação Francesinha",
      duration: "3h",
      objective:
        "Desenvolver maquiagem cênica e esmaltação artística aplicando técnicas de precisão e harmonia estética.",
      activities: [
        "Maquiagem cênica e aplicação de esmalte em estilo francesinha.",
        "Tema: Equipe de dança do Show Floresta Urbana.",
        "Caixa surpresa de materiais."
      ],
      deliveries: ["Apresentação visual final dos resultados."]
    },

    // DIA 2
    {
      id: "C",
      title: "Módulo C — Detox Lifting Facial (Grupo 1 e 2)",
      duration: "4h",
      objective:
        "Executar tratamentos faciais com foco em rejuvenescimento e lifting, aplicando técnicas de massagem e ultrassom.",
      activities: [
        "Detox Lifting Facial — Tratamentos estéticos para pele madura, Lash Lifting e Depilação.",
        "Procedimentos faciais com ênfase na área dos olhos, ultrassom e massagem lifting com gua sha."
      ],
      deliveries: ["Protocolo facial completo e avaliação de resultado."]
    },
    {
      id: "D",
      title: "Módulo D — Jet Leg Spa Corporal",
      duration: "4h",
      objective:
        "Realizar procedimentos corporais de spa com foco em relaxamento, drenagem linfática e bem-estar.",
      activities: [
        "Jet Leg Spa Corporal drain-detox e pedicure com esmalte em gel.",
        "Esfoliação, máscara detox, ILIB, massagem relaxante e drenagem linfática."
      ],
      deliveries: ["Relatório de execução e aplicação prática."]
    },

    // DIA 3
    {
      id: "E",
      title: "Módulo E — Sculpting Detox",
      duration: "3h",
      objective:
        "Aplicar técnicas corporais voltadas à modelagem, redução de calosidade e estímulo circulatório.",
      activities: [
        "Sculpting Detox: tratamento corporal com ultrassom e massagem modeladora com pantalas.",
        "Browlamination e aplicação de técnicas de tonificação."
      ],
      deliveries: ["Demonstração prática e protocolo de atendimento."]
    },
    {
      id: "F",
      title: "Módulo F — Embelezamento Masculino",
      duration: "3h",
      objective:
        "Desenvolver cuidados estéticos voltados ao público masculino com foco em limpeza facial, depilação e spa de mãos.",
      activities: [
        "Tratamento facial masculino e depilação estética.",
        "Oxygen Infusion Therapy com máscara de LED."
      ],
      deliveries: ["Apresentação prática e relatório técnico."]
    },
  ];

  const dias = [
    { dia: "Dia 1", modulos: modulos.slice(0, 2) },
    { dia: "Dia 2", modulos: modulos.slice(2, 4) },
    { dia: "Dia 3", modulos: modulos.slice(4, 6) },
  ];

  return (
    <section className="flex flex-col gap-10">
      <div className="flex flex-col gap-3">
        <h3 className="subtitulo text-center">Estética e Bem-estar</h3>
        <p className="text-center text-muted-foreground">
          Atividades práticas e módulos desenvolvidos ao longo dos três dias de prova.
        </p>
      </div>

      {dias.map((dia, i) => (
        <div key={i} className="space-y-4">
          <h4 className="text-lg font-semibold text-primary">{dia.dia}</h4>
          <Accordion type="single" collapsible className="w-full">
            {dia.modulos.map((m) => (
              <AccordionItem value={m.id} key={m.id}>
                <AccordionTrigger>
                  <span className="flex items-center gap-3">
                    <span className="inline-flex rounded-full border px-2 py-0.5 text-xs">
                      {m.duration}
                    </span>
                    {m.title}
                  </span>
                </AccordionTrigger>

                <AccordionContent className="flex flex-col gap-4">
                  <div>
                    <p className="font-medium">Objetivo</p>
                    <p className="text-balance">{m.objective}</p>
                  </div>

                  <div>
                    <p className="font-medium">Atividades</p>
                    <ul className="list-disc pl-6 space-y-1">
                      {m.activities.map((it, idx) => (
                        <li key={idx}>{it}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="font-medium">Entregas</p>
                    <ul className="list-disc pl-6 space-y-1">
                      {m.deliveries.map((it, idx) => (
                        <li key={idx}>{it}</li>
                      ))}
                    </ul>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      ))}
    </section>
  );
}
