import { redirect } from "next/navigation";

/** O modo foco virou o próprio cronômetro; o endereço antigo continua valendo. */
export default function FocoPage() {
  redirect("/cronometro");
}
