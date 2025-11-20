import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Microscope, Activity, Dna } from "lucide-react";
import { Icons } from "@/components/icons";

const infoCards = [
  {
    icon: <Icons.Cell className="h-10 w-10 text-primary" />,
    title: "¿Qué es una Célula?",
    description:
      "Las células son las unidades básicas de todos los seres vivos. Son tan pequeñas que necesitas un microscopio para verlas. La teoría celular incluye 3 postulados: unidad de origen, de estructura y de función.",
  },
  {
    icon: <Activity className="h-10 w-10 text-accent" />,
    title: "La Membrana",
    description:
      "La membrana es como el portero de la célula. Regula el paso de sustancias, decidiendo qué entra y qué sale para mantener todo en equilibrio.",
  },
  {
    icon: <Dna className="h-10 w-10 text-primary" />,
    title: "El Núcleo",
    description:
      "El núcleo es el centro de control. Contiene el material genético (ADN), que son las instrucciones para todo lo que la célula hace.",
  },
  {
    icon: <Microscope className="h-10 w-10 text-accent" />,
    title: "El Citoplasma",
    description:
      "Es una sustancia gelatinosa que llena la célula y alberga a los organelos: mitocondrias, ribosomas, cloroplastos, y más. ¡Aquí ocurre toda la acción!",
  },
];

export function InfoSection() {
  return (
    <section id="features" className="container py-20 md:py-24 lg:py-32">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 text-center">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
          Explora el Universo Microscópico
        </h2>
        <p className="text-muted-foreground md:text-xl/relaxed">
          Prepárate para sumergirte en el mundo de las células. Aprende datos curiosos sobre estas increíbles estructuras antes de poner a prueba tus conocimientos.
        </p>
      </div>
      <div className="mx-auto mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {infoCards.map((card) => (
          <Card
            key={card.title}
            className="group transform transition-transform duration-300 hover:-translate-y-2 hover:shadow-xl"
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-lg font-medium font-headline">
                {card.title}
              </CardTitle>
              {card.icon}
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                {card.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
