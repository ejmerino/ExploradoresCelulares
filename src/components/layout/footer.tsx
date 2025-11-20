export function Footer() {
  return (
    <footer className="w-full border-t border-border/40 bg-secondary/30 dark:bg-secondary/20">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 py-8 text-center md:text-left">
        <div>
          <h3 className="font-bold text-primary">Proyecto Escolar</h3>
          <p className="text-sm text-muted-foreground">
            Clase de Ciencias Naturales - Lic. Margarita Hernández
          </p>
        </div>
        <div>
          <h3 className="font-bold text-primary">Desarrollado Por</h3>
          <p className="text-sm text-muted-foreground">
            Emilio Nicolás Merino Calderón
          </p>
        </div>
      </div>
      <div className="bg-primary/80 py-2">
        <p className="text-center text-xs text-primary-foreground">
           © {new Date().getFullYear()} Exploradores Celulares. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
