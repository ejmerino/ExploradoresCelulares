import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Atom, BatteryCharging, Dna } from "lucide-react";
import { Icons } from "@/components/icons";

const infoCards = [
  {
    icon: <Icons.Cell className="h-10 w-10 text-primary" />,
    title: "What is a Cell?",
    description:
      "Cells are the basic building blocks of all living things. They are so tiny you need a microscope to see them!",
  },
  {
    icon: <BatteryCharging className="h-10 w-10 text-accent" />,
    title: "The Powerhouse",
    description:
      "Mitochondria are the powerhouses of the cell. They work like tiny batteries to give the cell energy.",
  },
  {
    icon: <Dna className="h-10 w-10 text-primary" />,
    title: "DNA: The Blueprint",
    description:
      "DNA holds all the instructions for a cell, telling it how to grow and work. It's like a recipe book for you!",
  },
  {
    icon: <Atom className="h-10 w-10 text-accent" />,
    title: "Amazing Ribosomes",
    description:
      "Ribosomes are protein builders. They are like tiny construction workers that build everything the cell needs.",
  },
];

export function InfoSection() {
  return (
    <section id="features" className="container py-20 md:py-24 lg:py-32">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 text-center">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
          Explore the Microscopic Universe
        </h2>
        <p className="text-muted-foreground md:text-xl/relaxed">
          Get ready to dive deep into the world of cells. Learn fun facts about
          these incredible structures before you test your knowledge.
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
