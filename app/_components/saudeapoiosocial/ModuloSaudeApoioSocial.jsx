import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function ModuloSaudeApoioSocial() {
  const modulos = [
    // ===== DIA 1 =====
    {
      id: "A",
      title: "Ambiente Hospitalar — Colostomia (Manhã)",
      duration: "9h às 12h55",
      objective:
        "Realizar cuidados com a bolsa de colostomia e orientar o cliente em relação à sua nova condição de saúde.",
      activities: [
        "Cliente com dor abdominal intensa, vômitos e sinais de desidratação após espetáculo no Senac Music Hall.",
        "Submetido a cirurgia de colostomia em caráter de urgência.",
        "Competidor deve realizar os cuidados com a bolsa e oferecer orientações adequadas."
      ],
      deliveries: ["Procedimento simulado e orientações registradas."]
    },
    {
      id: "B",
      title: "Instituição de Longa Permanência — Insuficiência Cardíaca e Renal (Manhã)",
      duration: "9h às 12h55",
      objective:
        "Realizar cuidados e orientações à cliente com Insuficiência Cardíaca Congestiva e início de insuficiência renal.",
      activities: [
        "Cliente acolhida provisoriamente em instituição de saúde após evento no Senac Music Hall.",
        "Apresenta ICC e insuficiência renal, exigindo controle rigoroso da hipertensão.",
        "Competidor deve realizar cuidados e orientações sobre a situação clínica."
      ],
      deliveries: ["Atendimento simulado com registro em prontuário."]
    },
    {
      id: "C",
      title: "Ambiente Ambulatorial 1 — Mastectomia e Sangramento (Manhã)",
      duration: "9h às 12h55",
      objective:
        "Prestar cuidados à cliente com histórico de mastectomia recente e sangramento decorrente de agressão.",
      activities: [
        "Cliente mulher transexual, pós-mastectomia há 20 dias devido a câncer de mama.",
        "Sofreu corte na mão após agressão durante evento no Senac Music Hall.",
        "Competidor deve tratar ferimento e oferecer acolhimento."
      ],
      deliveries: ["Atendimento ambulatorial e registro."]
    },
    {
      id: "D",
      title: "Ambiente Ambulatorial 2 — Asma e Amputação (Manhã)",
      duration: "9h às 12h55",
      objective:
        "Realizar cuidados e apoio emocional à cliente com amputação recente e crise asmática.",
      activities: [
        "Cliente com amputação da mão direita há dois meses por acidente de moto.",
        "Apresenta dispneia leve, ansiedade e insegurança.",
        "Competidor deve aplicar cuidados respiratórios e oferecer suporte emocional."
      ],
      deliveries: ["Atendimento completo e orientações ao paciente."]
    },
    {
      id: "E",
      title: "Ambiente Residencial (Cozinha) — Diabetes Mellitus e Esclerose Múltipla (Manhã)",
      duration: "9h às 12h55",
      objective:
        "Realizar cuidados e orientações à cliente com Diabetes tipo 1 e suspeita de Esclerose Múltipla.",
      activities: [
        "Cliente faz uso diário de insulina e apresenta suspeita de Esclerose Múltipla.",
        "Sofreu queda e está com ombro imobilizado.",
        "Competidor deve aplicar cuidados e orientar sobre autocuidado."
      ],
      deliveries: ["Protocolo de cuidados e simulação prática."]
    },
    {
      id: "F",
      title: "Ambiente Residencial (Quarto) — Parkinson e Pneumonia (Manhã)",
      duration: "9h às 12h55",
      objective:
        "Prestar cuidados à cliente com Parkinson e histórico recente de pneumonia.",
      activities: [
        "Cliente com tremores, rigidez e lentidão dos movimentos.",
        "Sofreu queda com lesão no joelho e teve pneumonia há um mês.",
        "Competidor deve realizar cuidados e orientações adequadas."
      ],
      deliveries: ["Simulação de cuidados domiciliares e registro."]
    },
    {
      id: "G",
      title: "Ambiente Virtual — Pôsteres (Manhã)",
      duration: "9h às 12h55",
      objective:
        "Elaborar pôsteres educativos sobre temas de saúde pública e reabilitação.",
      activities: [
        "Temas: Alzheimer, Colostomia, Asma e Tabagismo.",
        "Apresentações voltadas a pacientes e familiares."
      ],
      deliveries: ["Pôster digital educativo."]
    },
    {
      id: "H",
      title: "Ambiente Virtual — Autoavaliação e Registro (Manhã)",
      duration: "9h às 12h55",
      objective:
        "Refletir sobre o desempenho nas provas práticas e registrar as ações realizadas.",
      activities: [
        "Autoavaliação após provas de Insuficiência Cardíaca/Renal e Parkinson/Pneumonia.",
        "Anotações em prontuário eletrônico após Colostomia e Asma com Amputação."
      ],
      deliveries: ["Autoavaliação escrita e registro digital."]
    },

    // ===== TARDE (repetição dos mesmos ambientes) =====
    {
      id: "I",
      title: "Ambientes Diversos — Provas Repetidas (Tarde)",
      duration: "13h15 às 17h15",
      objective:
        "Reaplicação dos casos clínicos e reforço das práticas de cuidado, simulação e registro.",
      activities: [
        "Ambiente Hospitalar — Colostomia.",
        "Instituição de Longa Permanência — Insuficiência Cardíaca e Renal.",
        "Ambulatórios — Mastectomia, Asma e Amputação.",
        "Residenciais — Diabetes, Esclerose, Parkinson e Pneumonia.",
        "Ambiente Virtual — Pôsteres, Autoavaliação e Registro."
      ],
      deliveries: ["Revisão geral e prática aplicada nos diferentes contextos."]
    },
  ];

  const dias = [
    { dia: "Dia 1", modulos: modulos.slice(0, 9) },
    { dia: "Dia 2", modulos: modulos.slice(0, 9) }, // repetem os mesmos ambientes
    { dia: "Dia 3", modulos: modulos.slice(0, 9) }, // repetem os mesmos ambientes
  ];

  return (
    <section className="flex flex-col gap-10">
      <div className="flex flex-col gap-3">
        <p className="text-center text-muted-foreground">
          Atividades e simulações práticas realizadas durante os três dias de prova.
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
