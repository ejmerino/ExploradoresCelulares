
"use client";

export function AnimatedCell() {
  return (
    <div className="relative flex h-80 w-80 items-center justify-center sm:h-96 sm:w-96">
      {/* Cell body with pulse */}
      <div className="absolute h-full w-full scale-75 rounded-full bg-primary/10 animate-pulse-slow dark:bg-primary/20" />

      {/* Nucleus */}
      <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-primary/80">
        <div className="h-8 w-8 rounded-full bg-primary-foreground/50" />
      </div>

      {/* Orbiting Organelles */}
      <div className="absolute h-full w-full animate-orbit">
        <div className="absolute left-[15%] top-[15%] h-5 w-5 rounded-full bg-accent" />
      </div>
      <div className="absolute h-full w-full animate-orbit-reverse">
        <div className="absolute bottom-[20%] right-[20%] h-8 w-6 rounded-2xl bg-secondary-foreground/70 dark:bg-accent" />
      </div>
      <div className="absolute h-full w-full animate-orbit-fast">
        <div className="absolute right-[10%] top-[30%] h-3 w-3 rounded-full bg-accent/80" />
      </div>
    </div>
  );
}
