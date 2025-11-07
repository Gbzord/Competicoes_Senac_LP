"use client";

import { useEffect, useRef, useState } from "react";
import { enviarMensagem } from "@/lib/chatService";
import { autoLinkAndBold } from "@/lib/textFormat";

import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

import {
  MessageSquare,
  Send,
  Bot,
  User as UserIcon,
  HelpCircle,
} from "lucide-react";

const SUGGESTED_QUESTIONS = [
  "Olá, tudo bem?",
  "Quero saber mais sobre as competições",
  "Onde será a WorldSkills de 2025?",
];

export default function Chat() {
  const [mensagem, setMensagem] = useState("");
  const [showQuickReplies, setShowQuickReplies] = useState(true);
  const [botIsTyping, setBotIsTyping] = useState(false);
  const [messages, setMessages] = useState([]);
  const scrollRef = useRef(null);

  useEffect(() => {
    const saved =
      typeof window !== "undefined"
        ? sessionStorage.getItem("chatHistory")
        : null;
    if (saved) setMessages(JSON.parse(saved));
    else
      setMessages([
        {
          text:
            "Bem-vindo(a)! Eu sou a Ari IA. Use este chat para tirar suas dúvidas e receber ajuda rapidamente.",
          sender: "bot",
        },
      ]);
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      sessionStorage.setItem("chatHistory", JSON.stringify(messages));
    }
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, botIsTyping]);

  async function handleEnviar(e) {
    if (e) e.preventDefault();
    const txt = mensagem.trim();
    if (!txt) return;

    setMensagem("");
    setShowQuickReplies(false);
    setMessages((m) => [...m, { text: txt, sender: "user", ts: Date.now() }]);
    setBotIsTyping(true);

    try {
      const resposta = await enviarMensagem(txt);
      setMessages((m) => [
        ...m,
        {
          text: resposta || "Sem resposta.",
          sender: "bot",
          ts: Date.now(),
        },
      ]);
    } catch (err) {
      console.error(err);
      setMessages((m) => [
        ...m,
        {
          text:
            "Desculpe, ocorreu um erro ao processar sua solicitação.",
          sender: "bot",
          ts: Date.now(),
        },
      ]);
    } finally {
      setBotIsTyping(false);
    }
  }

  function sendQuickReply(texto) {
    setMensagem(texto);
    setTimeout(() => handleEnviar(), 0);
    setShowQuickReplies(false);
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Título/Intro opcional (combina com o 1º layout) */}
      <div className="mb-8 text-center">
        <h1 className="mb-2">Assistente Ari IA</h1>
        <p className="text-slate-600">
          Tire suas dúvidas instantaneamente com nosso assistente
        </p>
      </div>

      <Card className="shadow-2xl border-slate-200 overflow-hidden">
        {/* Header com gradiente */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-4 flex items-center gap-3">
          <div className="bg-white/20 backdrop-blur-sm p-2 rounded-xl">
            <MessageSquare className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1">
            <h2 className="text-white">Chat de Suporte</h2>
            <p className="text-blue-100 text-sm">Online agora</p>
          </div>
          <Badge
            variant="secondary"
            className="bg-white/20 text-white border-white/30"
          >
            IA
          </Badge>
        </div>

        {/* Área de mensagens */}
        <div
          className="h-[500px] overflow-y-auto p-6 bg-slate-50/50"
          ref={scrollRef}
        >
          <div className="space-y-4">
            {messages.map((msg, i) => (
              <MessageBubble key={i} msg={msg} />
            ))}

            {botIsTyping && (
              <div className="flex gap-3">
                <Avatar className="bg-gradient-to-br from-blue-500 to-purple-600">
                  <AvatarFallback>
                    <Bot className="w-5 h-5 text-white" />
                  </AvatarFallback>
                </Avatar>
                <div className="bg-white px-4 py-3 rounded-2xl rounded-tl-sm shadow-sm border border-slate-200">
                  <div className="flex gap-1">
                    <div
                      className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"
                      style={{ animationDelay: "0ms" }}
                    />
                    <div
                      className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"
                      style={{ animationDelay: "150ms" }}
                    />
                    <div
                      className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"
                      style={{ animationDelay: "300ms" }}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Sugestões (estilo do 1º componente) */}
          {showQuickReplies && !botIsTyping && (
            <div className="mt-8 space-y-3">
              <div className="flex items-center gap-2 text-slate-600 mb-4">
                <HelpCircle className="w-4 h-4" />
                <p className="text-sm">Sugestões rápidas:</p>
              </div>
              <div className="grid grid-cols-1 gap-2">
                {SUGGESTED_QUESTIONS.map((q, idx) => (
                  <button
                    key={idx}
                    onClick={() => sendQuickReply(q)}
                    className="text-left px-4 py-3 bg-white border border-slate-200 rounded-xl hover:border-blue-400 hover:bg-blue-50 transition-all text-sm text-slate-700 hover:text-blue-700"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Input */}
        <div className="p-4 bg-white border-t border-slate-200">
          <form onSubmit={handleEnviar} className="flex gap-2">
            <Input
              value={mensagem}
              onChange={(e) => setMensagem(e.target.value)}
              placeholder="Digite sua pergunta..."
              className="flex-1 bg-slate-50 border-slate-200 focus:border-blue-400"
              disabled={botIsTyping}
            />
            <Button
              type="submit"
              disabled={!mensagem.trim() || botIsTyping}
              className="bg-gradient-to-br from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 px-6"
            >
              <Send className="w-4 h-4" />
            </Button>
          </form>
          <p className="text-xs text-slate-400 mt-2 text-center">
            Pressione Enter para enviar sua mensagem
          </p>
        </div>
      </Card>

      <p className="text-center text-sm text-slate-500 mt-6">
        💡 Este é um assistente virtual com respostas automáticas baseadas em IA
      </p>
    </div>
  );
}

function MessageBubble({ msg }) {
  const isUser = msg.sender === "user";

  return (
    <div
      className={`flex gap-3 ${isUser ? "flex-row-reverse" : "flex-row"}`}
    >
      <Avatar
        className={`${
          !isUser
            ? "bg-gradient-to-br from-blue-500 to-purple-600"
            : "bg-slate-700"
        } flex-shrink-0`}
      >
        <AvatarFallback>
          {isUser ? (
            <UserIcon className="w-5 h-5 text-black" />
          ) : (
            <Bot className="w-5 h-5 text-black" />
          )}
        </AvatarFallback>
      </Avatar>

      <div className={`max-w-[80%] ${isUser ? "items-end" : "items-start"}`}>
        <div
          className={`px-4 py-3 rounded-2xl ${
            isUser
              ? "bg-gradient-to-br from-blue-500 to-purple-600 text-white rounded-tr-sm"
              : "bg-white text-slate-900 shadow-sm border border-slate-200 rounded-tl-sm"
          }`}
          dangerouslySetInnerHTML={{ __html: autoLinkAndBold(msg.text) }}
        />
      </div>
    </div>
  );
}
