import { redirect } from "next/navigation";

/** A grade de horários mora no Painel agora; links antigos caem lá. */
export default function MateriasPage() {
  redirect("/painel#grade");
}
