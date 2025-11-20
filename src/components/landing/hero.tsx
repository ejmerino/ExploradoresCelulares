
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { AnimatedCell } from "./animated-cell";

export function Hero() {
  return (
    <section className="w-full overflow-hidden bg-secondary/50 py-20 dark:bg-secondary/20 md:py-32 lg:py-40">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid items-center gap-6 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-4">
            <h1 className="text-4xl font-bold tracking-tighter text-primary sm:text-5xl md:text-6xl font-headline">
              Discover the Tiny World Inside You!
            </h1>
            <p className="max-w-[600px] text-muted-foreground md:text-xl">
              Welcome to Cell Explorers! A fun and interactive way for kids to
              learn about the amazing building blocks of life. Are you ready
              for an adventure?
            </p>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Button asChild size="lg" className="group">
                <Link href="/quiz">
                  Start Quiz
                  <ArrowRight className="ml-2 inline-block h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>
          </div>
          <div className="relative flex justify-center">
            <div className="absolute -top-8 -left-8 h-32 w-32 animate-blob rounded-full bg-primary/20 blur-3xl" />
            <div className="absolute -bottom-8 -right-8 h-32 w-32 animate-blob rounded-full bg-accent/20 blur-3xl [animation-delay:2s]" />
            <div className="absolute -bottom-8 -left-8 h-32 w-32 animate-blob rounded-full bg-secondary/20 blur-3xl [animation-delay:4s]" />
            <AnimatedCell />
          </div>
        </div>
      </div>
    </section>
  );
}
