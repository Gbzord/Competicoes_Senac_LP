import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function ModuloAplicacoesWebMobile() {
  const modulos = [
    { id: "A", title: "Módulo A — UX Research e Análise de Necessidades", duration: "4h", objective: "Identificar os principais perfis de usuários da plataforma Vida+Fácil e levantar necessidades reais a partir dos dados fornecidos.", activities: ["Leitura e interpretação de entrevistas e relatórios de observação", "Criação da matriz CSD (Certezas, Suposições, Dúvidas)", "Criação de personas", "Criação do mapa de navegação", "Identificação de requisitos funcionais e não funcionais", "Inicialização/atualização do repositório GitHub nos módulos subsequentes", "Criação do README (contexto do projeto, stack, instalação, execução, uso, autores, licença e links úteis)"], deliveries: ["Documento de especificação de software contendo: Personas, Matriz CSD preenchida, Requisitos Funcionais e Não Funcionais", "Diagrama de Caso de Uso", "Mapa de navegação / jornada do cliente"] },
    { id: "B", title: "Módulo B — UI Design e Arquitetura da Informação", duration: "4h", objective: "Estruturar o design do produto com foco em acessibilidade, usabilidade e UX.", activities: ["Criação de wireframes (baixa fidelidade)", "Criação de protótipos navegáveis (alta fidelidade)", "Definição de paleta de cores e tipografia acessível", "Aplicação de design responsivo e princípios mobile-first"], deliveries: ["Wireframes digitais (Mobile ou Desktop) de baixa fidelidade", "Protótipo interativo (Figma/Adobe XD ou similar)", "Style Guide atrelado ao protótipo", "Justificativas de design anexas à especificação de software"], notes: ['Contraste mínimo conforme WCAG: 4.5:1 para texto normal e 3:1 para texto grande (≥18pt ou ≥14pt bold). Fonte: WebAIM/W3C.'], links: [{ label: "Critério de Contraste (WebAIM)", href: "https://webaim.org/articles/contrast/#:~:text=1.4.3%20Contraste%20(M%C3%ADnimo)" }] },
    { id: "C", title: "Módulo C — Camada de Domínio e Banco de Dados", duration: "4h", objective: "Estruturar a base de dados e a camada de abstração para a lógica do sistema.", activities: ["Modelagem do banco (modelo físico)", "Criação dos scripts SQL (DDL e DML)", "Implementação da camada de domínio (Model/DTO)"], deliveries: ["Inclusão no documento de especificação: Diagrama de Classes e DER", "Script SQL de criação de tabelas e carga inicial", "Código-fonte da camada de domínio do banco", "Documento DER final"] },
    { id: "D", title: "Módulo D — Comunicação de Dados e APIs", duration: "4h", objective: "Desenvolver o back-end com integração segura ao banco e expor funcionalidades via API REST.", activities: ["Criação de APIs REST para login, cadastro e agendamento", "Integração com banco de dados", "Autenticação e proteção (tokens, validação, sessão)", "Documentação com Swagger/OpenAPI"], deliveries: ["API funcional com métodos GET, POST, PUT e DELETE", "Documentação OpenAPI hospedada localmente"] },
    { id: "E", title: "Módulo E — Camada Visual e Integração", duration: "4h", objective: "Criar a interface do portal conforme os protótipos e integrar com o back-end.", activities: ["Desenvolvimento de front-end (HTML/CSS/JS ou framework)", "Consumo de APIs", "Implementação de responsividade e acessibilidade (WCAG)"], deliveries: ["Interface funcional e responsiva", "Integração completa com o back-end", "Compatibilidade Desktop e Mobile (iPhone XR)"], notes: ['Contraste mínimo conforme WCAG: 4.5:1 para texto normal e 3:1 para texto grande (≥18pt ou ≥14pt bold). Fonte: WebAIM/W3C.'], links: [{ label: "Critério de Contraste (WebAIM)", href: "https://webaim.org/articles/contrast/#:~:text=1.4.3%20Contraste%20(M%C3%ADnimo)" }] },
    { id: "F", title: "Módulo F — Testes e Publicação", duration: "2h", objective: "Publicar a aplicação, executar melhorias finais e preparar o pitch de apresentação.", activities: ["Publicação da aplicação em servidor", "Ajustes e melhorias no projeto", "Elaboração do roteiro do pitch"], deliveries: ["Código-fonte completo com README e repositório", "Aplicação disponível para acesso", "Pitch de 5 a 10 minutos após a finalização"] },
  ];

  const dias = [
    { dia: "1º Dia", modulos: modulos.slice(0, 2) }, 
    { dia: "2º Dia", modulos: modulos.slice(2, 4) }, 
    { dia: "3º Dia", modulos: modulos.slice(4, 6) }, 
  ];

  return (
    <section className="flex flex-col gap-10">
      <div className="flex flex-col gap-3">
        <h3 className="subtitulo text-center">Módulos</h3>
        <p className="text-center text-muted-foreground">
          Estes foram os módulos realizados ao longo dos 3 dias de prova.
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

                  {m.notes?.length ? (
                    <div className="text-sm opacity-80">
                      {m.notes.map((n, idx) => (
                        <p key={idx} className="text-pretty">{n}</p>
                      ))}
                    </div>
                  ) : null}

                  {m.links?.length ? (
                    <div className="text-sm">
                      <p className="font-medium">Referências</p>
                      <ul className="list-disc pl-6">
                        {m.links.map((l, idx) => (
                          <li key={idx}>
                            <a
                              className="underline underline-offset-4"
                              href={l.href}
                              target="_blank"
                              rel="noreferrer"
                            >
                              {l.label}
                            </a>
                          </li>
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
