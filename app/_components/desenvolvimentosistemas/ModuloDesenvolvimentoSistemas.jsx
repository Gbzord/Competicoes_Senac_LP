import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function ModuloDesenvolvimentoSistemas() {
  const modulos = [
    { id: "A", title: "Módulo A — Modelagem e Banco De Dados", duration: "2h", objective: "Estruturar um modelo de banco de dados relacional eficiente, consistente e escalável que suporte as regras de negócio do sistema proposto, garantindo integridade referencial, desempenho nas consultas e facilidade de manutenção.", activities: ["Análise do problema e identificação das informações essenciais, entidades envolvidas e regras de negócio.", "Definição das entidades, atributos e relacionamentos, representados no Diagrama Entidade-Relacionamento (DER).", "Conversão do modelo conceitual em estrutura relacional, definindo tabelas, chaves primárias, estrangeiras e restrições de integridade.", "Implementação do banco no SGBD escolhido, com ajustes de tipos de dados, índices e normalização para otimizar desempenho.", "Inserção de dados de teste, execução de consultas e verificação da consistência e aderência às regras de negócio.", "Inicialização/atualização do repositório GitHub nos módulos subsequentes."], deliveries: ["Algoritmo (Script) .sql + DER. "] },
    { id: "B", title: "Módulo B — UI Design e Arquitetura da Informação", duration: "4h", objective: "Estruturar o design do produto com foco em acessibilidade, usabilidade e UX.", activities: [ "Criação de protótipos navegáveis (alta fidelidade).", "Definição de paleta de cores e tipografia acessível.", "Aplicação de design responsivo e princípios."], deliveries: ["Wireframes digitais Desktop de alta fidelidade.", "Protótipo interativo (Figma)."], notes: '', links: '' },
    { id: "C", title: "Módulo C — CRUD Usuário", duration: "2h", objective: "Estruturar e implementar — CRUD de Usuários — que fornece persistência, regras de domínio e interfaces de acesso para gerir participantes, organizadores e administradores do sistema de gerenciamento de eventos, garantindo segurança, validação, performance e integração com a camada front-end em Next.js/Tailwind CSS.", activities: [ "API/Back-end:endpoints GET, POST , PUT e Delete além de tratamento de erros , autenticação (JWT).","Validação e segurança: hashing de senha (bcryptjs), proteção contra injeção SQL, validação no backend e sanitização de inputs.","Integração Front-end (Next.js/Tailwind): página/componente para criação do módulo (Usuário) perfil de usuário; chamadas aos endpoints via (fetch/axios); feedbacks UI e estados."], deliveries: ["Código-fonte da camada de domínio e API.", "Código-fonte do front-end Next.js/Tailwind (páginas contendo módulo de gerenciamento usuario, criação/edição, componente de formulário e estilos)."] },
    { id: "D", title: "Módulo D — CRUD Eventos e Setores", duration: "2h 50min", objective: "Estruturar e implementar  — CRUD de Eventos e Setores — que oferece persistência, regras de domínio e interfaces para criar, gerenciar e consultar eventos e seus setores/zonas no sistema de gerenciamento de eventos, assegurando consistência (capacidade, data), controle de acesso, performance e integração com a camada front-end em Next.js/Tailwind CSS.", activities: ["API/Back-end:endpoints GET, POST , PUT e Delete além de tratamento de erros ara CRUD de eventos e setores (incluindo listagem com filtros por data, local e status, paginação, endpoints para recuperar setores de um evento e atualizar capacidades);transações ACID ao alterar capacidades.", "Validação e segurança: autorização por rotas (/admins podem criar/editar), validação de entrada no backend,operações de reserva/capacidade.","Integração Front-end (Next.js/Tailwind): páginas/componentes para criação/edição de gerenciamento de eventos, gerenciamento de setores (adicionar/editar/remover), chamadas aos endpoints via (fetch/axios) e feedbacks UI."], deliveries: ["Código-fonte Back End da camada de domínio e API.", "Código-fonte do Front-end (páginas de criação/edição de eventos, gerenciamento de setores, componentes reutilizáveis e estilos)."] },
    { id: "E", title: "Continuação Módulo D — Vendas e Validações , Visualizar Ingresso , CRUD Clientes", duration: "8h", objective: "Implementar o conjunto de funcionalidades de Vendas e Validações, Visualizar Ingresso e CRUD de Clientes para o sistema de gerenciamento de eventos, controle de disponibilidade, verificação de ingresso e integridade dos dados, com integração ao front-end em Next.js/Tailwind e ao SGBD escolhido." , activities: ["API/Back-end: endpoints GET, POST , PUT e Delete além de tratamento de erros para CRUD de clientes, iniciar/confirmar/cancelar vendas, listar ingressos por cliente/evento, visualizar detalhe do ingresso, validação de ingresso (endpoint para check-in com atualização de status). Autenticação/ autorização.", "Front-end Next.js/Tailwind: componentes para cadastro/edição de clientes, fluxo de compra , página de com visualização de ingresso."], deliveries: ["Código-fonte Back End da camada de domínio e API .", "Código-fonte do Front-end Next.js/Tailwind (páginas de cadastro de clientes, fluxo de compra/checkout, página “Meus Ingressos”, componente de visualização/QR/PDF e tela de validação/check-in)."], notes: '', links: '' },
    { id: "F", title: "Módulo F — Login , Dowloand de Ingresso e Validador", duration: "2h", objective: "Desenvolver o módulo responsável pela autenticação de usuários, acesso seguro aos ingressos , garantindo integridade, segurança e usabilidade dentro do sistema de gerenciamento de eventos.", activities: ["Implementação do sistema de autenticação (login, logout e recuperação de senha) com criptografia de senhas e geração de tokens JWT.",
"Criação da tela de login integrada ao back-end, utilizando Next.js e Tailwind CSS, com validação de credenciais e feedbacks visuais.",
"Desenvolvimento do serviço de ingressos único e autenticado.",
"Implementação da página permitindo visualização dos ingressos adquiridos.",
"Construção do módulo Validador (API + interface) para leitura e verificação dos ingressos.",
"Aplicação de regras de segurança e controle de acesso.",], deliveries: ["Código-fonte completo com README e repositório", "Aplicação disponível para acesso"] },
    { id: "G", title: "Módulo G — Dashboard", duration: "2h", objective: "Desenvolver o módulo de Dashboard para visualização de métricas e indicadores do sistema de gerenciamento de eventos, fornecendo uma interface dinâmica e responsiva para administradores e organizadores acompanharem vendas, ingressos e público em tempo real.", activities: ["Modelagem e integração dos dados analíticos (eventos, vendas, ingressos, clientes e check-ins) ao banco de dados.",
"Implementação de endpoints específicos para coleta e agregação de métricas (totais, médias e estatísticas de desempenho).",
"Desenvolvimento do front-end do Dashboard em Next.js/Tailwind, com gráficos e cards interativos (vendas diárias, setores ocupados, taxa de check-in).",
"Utilização de bibliotecas de visualização (Recharts ou Chart.js) para criação de gráficos de barras, pizza e linha.",
"Aplicação de filtros e ordenações dinâmicas por data, evento ou setor.", 
"Desenvolvimento de componentes responsivos com atualizações em tempo real (via polling ou WebSocket, se aplicável).",
"Implementação de autenticação por perfil (admin/organizador) para acesso controlado às métricas.",
"Testes de desempenho e validação das consultas para garantir tempo de resposta otimizado."], deliveries: ["Dashboard funcional integrado ao sistema, com visualização de métricas atualizadas.",
"Endpoints e consultas otimizadas para geração de relatórios e gráficos.",
"Interface responsiva e estilizada com Tailwind, contendo painéis de indicadores e filtros dinâmicos.",
"Documentação técnica do módulo, incluindo arquitetura de dados e endpoints utilizados.",
"Scripts de teste e validação de performance dos componentes de visualização.",
"Repositório atualizado com código-fonte completo e instruções de execução."] },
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
