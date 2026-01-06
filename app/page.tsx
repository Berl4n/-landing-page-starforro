import { Button } from "@/components/ui/button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Input } from "@/components/ui/input"
import { Instagram, ArrowRight, MapPin, CheckCircle2, Award } from "lucide-react"
import Link from "next/link"

export default function StarForrosLanding() {
  return (
    <main className="min-h-screen font-sans selection:bg-accent selection:text-primary">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border/40">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <img src="/logo.png" alt="Star Forros Logo" className="h-12 w-auto" />
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold uppercase tracking-wider">
            <Link href="#premium" className="hover:text-primary transition-colors">
              Linha Premium
            </Link>
            <Link href="#sobre" className="hover:text-primary transition-colors">
              Sobre
            </Link>
            <Link href="#lojas" className="hover:text-primary transition-colors">
              Lojas
            </Link>
            <Link href="#parceiro" className="hover:text-primary transition-colors">
              Parceiros
            </Link>
          </nav>

          <Button
            variant="default"
            className="hidden sm:flex bg-accent text-primary hover:bg-accent/90 font-bold border-none"
          >
            ORÇAMENTO WHATSAPP
          </Button>

          <button className="md:hidden">
            <div className="w-6 h-px bg-foreground mb-1.5" />
            <div className="w-6 h-px bg-foreground" />
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6 bg-primary text-primary-foreground">
        <div className="container mx-auto text-center max-w-5xl">
          <h1 className="font-serif text-6xl md:text-8xl leading-tight mb-8 animate-in fade-in slide-in-from-bottom-10 duration-1000">
            A maior do Brasil, <br />
            <span className="italic text-accent">agora no seu lar.</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-200">
            A maior revenda de forro PVC amadeirado do Brasil. Soluções ideais para quem busca durabilidade, proteção e
            elegância para o lar.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-14 duration-1000 delay-400">
            <Button
              size="lg"
              className="rounded-full px-12 py-8 text-lg bg-accent text-primary hover:bg-accent/90 font-bold border-none"
            >
              CONHEÇA NOSSOS PRODUTOS
            </Button>
            <Button
              variant="ghost"
              size="lg"
              className="group rounded-full text-lg text-primary-foreground hover:bg-white/10"
            >
              VER GUIA DE MONTAGEM <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Product Image */}
      <section className="px-6 mb-32">
        <div className="container mx-auto aspect-video relative overflow-hidden group">
          <img
            src="/luxury-pvc-ceiling-texture-wood-mogno.jpg"
            alt="Star Forros Premium Ceiling"
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/10 transition-opacity group-hover:opacity-0" />
          <div className="absolute bottom-10 left-10 text-white flex gap-20">
            <div className="flex flex-col gap-1">
              <span className="text-xs uppercase tracking-[0.3em] opacity-80">Modelo</span>
              <span className="text-lg font-serif italic">Mogno Imperial</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-xs uppercase tracking-[0.3em] opacity-80">Durabilidade</span>
              <span className="text-lg font-serif italic">20+ Anos</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats/Badges */}
      <section className="bg-accent text-primary py-20 mb-32">
        <div className="container mx-auto px-6 flex flex-wrap justify-between items-center gap-12">
          <div className="flex flex-col items-center text-center">
            <Award className="w-12 h-12 mb-4 text-primary" />
            <span className="text-3xl font-black italic">3 ANOS</span>
            <span className="text-sm uppercase tracking-widest font-bold opacity-80">Melhor PVC Amadeirado</span>
          </div>
          <div className="h-px w-full md:w-px md:h-20 bg-background/20" />
          <div className="flex flex-col items-center text-center">
            <CheckCircle2 className="w-12 h-12 mb-4 text-primary" />
            <span className="text-3xl font-black italic">100%</span>
            <span className="text-sm uppercase tracking-widest font-bold opacity-80">Matéria-Prima Virgem</span>
          </div>
          <div className="h-px w-full md:w-px md:h-20 bg-background/20" />
          <div className="flex flex-col items-center text-center">
            <MapPin className="w-12 h-12 mb-4 text-primary" />
            <span className="text-3xl font-black italic">+30 LOJAS</span>
            <span className="text-sm uppercase tracking-widest font-bold opacity-80">Presença Nacional</span>
          </div>
        </div>
      </section>

      {/* Premium Line Section */}
      <section id="premium" className="py-24 px-6 bg-secondary/30">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
            <div className="max-w-xl">
              <span className="text-primary font-bold tracking-[0.4em] uppercase text-xs mb-4 block">
                Elegância e Praticidade
              </span>
              <h2 className="text-5xl font-serif mb-6 leading-tight">Linha Premium Amadeirada</h2>
              <p className="text-muted-foreground text-lg">
                Design exclusivo disponível em três opções de cores. Pigmentação especial incorporada diretamente na
                matéria-prima para durabilidade infinita.
              </p>
            </div>
            <Button size="lg" className="rounded-none px-12 py-8 bg-foreground hover:bg-foreground/90">
              FAZER PEDIDO AGORA
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { name: "Mogno", query: "dark mahogany wood texture" },
              { name: "Cerejeira", query: "cherry wood texture warm" },
              { name: "Nogueira", query: "walnut wood texture dark" },
            ].map((wood) => (
              <div key={wood.name} className="group cursor-pointer">
                <div className="aspect-[4/5] bg-muted mb-6 overflow-hidden relative">
                  <img
                    src={`/.jpg?height=800&width=640&query=${wood.query}`}
                    alt={wood.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Button
                      variant="outline"
                      className="border-white text-white hover:bg-white hover:text-black rounded-none bg-transparent"
                    >
                      VER DETALHES
                    </Button>
                  </div>
                </div>
                <h3 className="text-2xl font-serif mb-1 uppercase tracking-wider">{wood.name}</h3>
                <span className="text-sm text-muted-foreground uppercase tracking-widest">Linha Premium</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Store Location Map Placeholder */}
      <section id="lojas" className="py-32 px-6 overflow-hidden">
        <div className="container mx-auto flex flex-col lg:flex-row gap-20">
          <div className="lg:w-1/3">
            <h2 className="text-4xl font-serif mb-8">Encontre a Star Forros mais próxima</h2>
            <p className="text-muted-foreground mb-12">
              Estamos presentes em mais de 8 estados com atendimento especializado para o seu projeto.
            </p>

            <div className="space-y-6">
              {["Alagoas", "Pernambuco", "Bahia", "Paraíba", "Sergipe", "Rio Grande do Norte", "São Paulo"].map(
                (estado) => (
                  <div
                    key={estado}
                    className="flex items-center justify-between py-4 border-b border-border hover:text-primary cursor-pointer transition-colors group"
                  >
                    <span className="text-sm font-medium uppercase tracking-[0.2em]">{estado}</span>
                    <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
                  </div>
                ),
              )}
            </div>
          </div>
          <div className="lg:w-2/3 bg-muted aspect-square lg:aspect-video relative grayscale hover:grayscale-0 transition-all duration-1000">
            <img
              src="/map-brazil-locations-abstract.jpg"
              alt="Store Locations Map"
              className="w-full h-full object-cover"
            />
            <div className="absolute top-1/2 left-1/3 w-4 h-4 bg-primary rounded-full animate-ping" />
            <div className="absolute top-2/3 left-1/4 w-4 h-4 bg-primary rounded-full animate-ping delay-150" />
            <div className="absolute top-1/4 left-1/2 w-4 h-4 bg-primary rounded-full animate-ping delay-300" />
          </div>
        </div>
      </section>

      {/* Partner/Cashback Section */}
      <section id="parceiro" className="py-24 px-6 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/20 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/20 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2" />

        <div className="container mx-auto text-center max-w-4xl relative z-10">
          <span className="text-accent font-bold tracking-[0.4em] uppercase text-xs mb-6 block">Seja um Parceiro</span>
          <h2 className="text-5xl font-serif mb-8 leading-tight">Programa Montador Estrela</h2>
          <p className="text-lg opacity-80 mb-12 leading-relaxed">
            Seja um montador e tenha CASHBACK EXCLUSIVO nas suas compras. <br className="hidden md:block" />
            Comprou, acumulou, ganhou. Valorize o seu trabalho com a maior marca do país.
          </p>
          <Button
            size="lg"
            className="rounded-full px-16 py-8 text-lg bg-accent hover:bg-accent/90 text-primary font-black border-none"
          >
            QUERO SER UM PARCEIRO
          </Button>
        </div>
      </section>

      {/* FAQ / Support */}
      <section className="py-32 px-6">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-4xl font-serif mb-16 text-center">Dúvidas Frequentes</h2>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1" className="border-b border-border/60 py-4">
              <AccordionTrigger className="text-lg font-medium hover:no-underline">
                Qual a durabilidade do forro de PVC?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                Nossos forros são fabricados com matéria-prima 100% virgem e pigmentação integrada, garantindo que a cor
                e a estrutura permaneçam intactas por mais de 20 anos se instalados corretamente.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2" className="border-b border-border/60 py-4">
              <AccordionTrigger className="text-lg font-medium hover:no-underline">
                Como funciona a manutenção?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                A manutenção é extremamente simples: basta um pano úmido e detergente neutro. Para um brilho extra,
                recomendamos nossa Cera Autobrilhante Star Forros.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3" className="border-b border-border/60 py-4">
              <AccordionTrigger className="text-lg font-medium hover:no-underline">
                Posso instalar em áreas úmidas?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                Sim! O PVC é totalmente resistente à água e umidade, sendo a solução perfeita para banheiros, cozinhas e
                áreas de serviço.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground border-t border-white/10 pt-24 pb-12 px-6">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-3 mb-8">
                <img src="/logo.png" alt="Star Forros Logo" className="h-10 w-auto" />
              </div>
              <p className="text-primary-foreground/60 max-w-sm mb-8">
                A Star Forros é líder em forros PVC no Brasil, garantindo a melhor experiência de compra e qualidade
                superior há mais de 10 anos.
              </p>
              <div className="flex gap-4">
                <Link
                  href="#"
                  className="p-3 border border-border hover:bg-primary hover:text-white hover:border-primary transition-all"
                >
                  <Instagram className="w-5 h-5" />
                </Link>
                <Link
                  href="#"
                  className="p-3 border border-border hover:bg-primary hover:text-white hover:border-primary transition-all"
                >
                  <span className="font-bold text-sm">FB</span>
                </Link>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.3em] mb-8">Navegação</h4>
              <ul className="space-y-4 text-sm text-muted-foreground font-medium">
                <li>
                  <Link href="#" className="hover:text-primary transition-colors">
                    Produtos
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary transition-colors">
                    Lojas
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary transition-colors">
                    Sobre Nós
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary transition-colors">
                    SAC
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.3em] mb-8">Newsletter</h4>
              <p className="text-sm text-muted-foreground mb-6">Receba atualizações e promoções exclusivas.</p>
              <div className="flex gap-2">
                <Input placeholder="E-mail" className="rounded-none border-foreground/20 focus:border-primary" />
                <Button className="rounded-none bg-foreground hover:bg-primary transition-colors px-6">OK</Button>
              </div>
            </div>
          </div>

          <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-bold">
            <span>© 2026 STAR FORROS. TODOS OS DIREITOS RESERVADOS.</span>
            <div className="flex gap-8">
              <Link href="#" className="hover:text-primary transition-colors">
                Privacidade
              </Link>
              <Link href="#" className="hover:text-primary transition-colors">
                Termos
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
