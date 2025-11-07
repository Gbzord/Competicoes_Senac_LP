import api from "@/lib/api";

export async function enviarMensagem(texto) {
  const { data } = await api.post("/chat", { message: texto });
  return typeof data === "string" ? data : (data.reply || data.message || "");
}