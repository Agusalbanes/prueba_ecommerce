export function Hero() {
  return (
    <section className="relative bg-secondary overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-5xl lg:text-6xl font-serif font-bold text-balance leading-tight">
              Nueva Colección Primavera
            </h2>
            <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
              Descubre las últimas tendencias en moda con nuestra colección exclusiva. Diseños únicos que reflejan tu
              estilo personal.
            </p>
            <div className="flex gap-4">
              <button className="px-8 py-3 bg-foreground text-background font-medium rounded-lg hover:bg-foreground/90 transition-colors">
                Explorar Colección
              </button>
              <button className="px-8 py-3 border-2 border-foreground text-foreground font-medium rounded-lg hover:bg-foreground hover:text-background transition-colors">
                Ver Lookbook
              </button>
            </div>
          </div>
          <div className="relative h-[400px] lg:h-[500px]">
            <img
              src="/elegant-fashion-model-wearing-pastel-spring-clothi.jpg"
              alt="Colección Primavera"
              className="w-full h-full object-cover rounded-2xl shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
