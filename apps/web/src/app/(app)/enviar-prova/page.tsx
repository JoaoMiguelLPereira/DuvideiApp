import { redirect } from "next/navigation";

/** O envio de provas agora é feito pelo "Enviar PDF" da biblioteca. */
export default function EnviarProvaPage() {
  redirect("/enviar");
}
