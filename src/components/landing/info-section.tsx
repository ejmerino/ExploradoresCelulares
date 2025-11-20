import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Microscope, Dna, Bot, BookOpen } from "lucide-react";
import { Icons } from "@/components/icons";

const infoCards = [
  {
    icon: <Icons.Cell className="h-10 w-10 text-primary" />,
    title: "¿Qué es una Célula?",
    description:
      "Las células son las unidades básicas de todos los seres vivos. ¡Son como los ladrillos de una casa! Son tan pequeñas que necesitas un microscopio para verlas.",
  },
  {
    icon: <BookOpen className="h-10 w-10 text-accent" />,
    title: "La Teoría Celular",
    description:
      "¡Una idea súper importante! Nos dice que 1) todos los seres vivos están hechos de células, 2) las funciones vitales ocurren en ellas y 3) toda célula viene de otra célula.",
  },
  {
    icon: <Dna className="h-10 w-10 text-primary" />,
    title: "El Núcleo: El Cerebro",
    description:
      "El núcleo es el centro de control. Contiene el ADN, que son las instrucciones secretas para todo lo que la célula debe hacer, ¡como un director de orquesta!",
  },
  {
    icon: <Microscope className="h-10 w-10 text-accent" />,
    title: "Tipos de Células",
    description:
      "Existen dos súper equipos: las Procariotas (sin un núcleo ordenado) y las Eucariotas (con un núcleo bien definido). ¡Los animales y plantas somos del equipo Eucariota!",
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
            className="group transform transition-transform duration-300 hover:-translate-y-2 hover:shadow-xl dark:border-primary/20 dark:hover:border-primary/40 dark:bg-background"
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xl font-bold font-headline">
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
