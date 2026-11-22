import { Metadata } from "next";
import { Resume } from "./resume";

export const metadata: Metadata = {
  title: "Ксения Старкова | Frontend Developer — React, TypeScript",
  description:
    "Резюме Ксении Старковой: React, TypeScript, проекты БКС, WHOOSH и Московской биржи. Опыт работы, навыки, образование и контакты.",
};

export default function KseniaStarkova3() {
  return <Resume />;
}
