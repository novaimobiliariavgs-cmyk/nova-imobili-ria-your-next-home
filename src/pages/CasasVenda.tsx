import { Link } from "react-router-dom";
import { MessageCircle, Search, KeyRound, FileCheck, Scale, ShieldCheck, MapPin, Clock } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ScrollReveal";
import { PropertyCard } from "@/components/PropertyCard";
import { useImoveis } from "@/hooks/useImoveis";
import { getWhatsAppLink } from "@/data/properties";
import { ALUGUEL_PATH } from "@/pages/Aluguel";

export const CASAS_VENDA_PATH = "/casas-a-venda-vargem-grande-do-sul";
// Mesmos filtros usados no pré-render (scripts/prerender.mjs), para a lista sair no HTML.
export const CASAS_VENDA_FILTROS = { finalidade: "venda", tipo: "casa", status: "ativo" };

const etapas = [
  { icon: Search, title: "1. Escolha a casa", desc: "Veja abaixo as casas à venda ou conte pelo WhatsApp o que procura: bairro, quartos e valor." },
  { icon: KeyRound, title: "2. Visite o imóvel", desc: "Agendamos a visita no melhor horário para você, com um corretor da Nova." },
  { icon: FileCheck, title: "3. Documentação", desc: "Orientamos sobre os documentos do imóvel e das partes antes de qualquer pagamento." },
  { icon: Scale, title: "4. Contrato seguro", desc: "Contrato de compra e venda elaborado e revisado por advogados." },
];

const diferenciais = [
  { icon: ShieldCheck, title: "Segurança jurídica", desc: "Os sócios da Nova são advogados: o contrato de compra e venda é feito com rigor jurídico." },
  { icon: MapPin, title: "Imobiliária local", desc: "Escritório no Centro de Vargem Grande do Sul, na Rua Saldanha Marinho, 570." },
  { icon: Clock, title: "Atendimento rápido", desc: "Segunda a sexta, das 8h às 11h e das 13h às 17h, pelo WhatsApp ou no escritório." },
];

const faq = [
  {
    q: "Quais casas estão à venda em Vargem Grande do Sul?",
    a: "As casas à venda pela Nova Imobiliária aparecem nesta página, com fotos, bairro e valor. A lista é atualizada sempre que um imóvel entra ou é vendido. Se não encontrar o que procura, chame no WhatsApp (19) 99224-3434.",
  },
  {
    q: "Como agendar uma visita?",
    a: "Clique no imóvel e use o botão de WhatsApp, ou chame pelo (19) 99224-3434 informando o código da casa. Marcamos a visita no horário que for melhor para você.",
  },
  {
    q: "A Nova cuida do contrato de compra e venda?",
    a: "Sim. Os contratos são elaborados e revisados pelos sócios advogados da Nova, com atenção à documentação do imóvel e das partes.",
  },
  {
    q: "Quero vender minha casa. A Nova pode anunciar?",
    a: "Sim. Avaliamos o imóvel, anunciamos, levamos os interessados para visitar e cuidamos do contrato. Veja como anunciar na página Anuncie seu imóvel.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function CasasVendaPage() {
  useSEO(
    "Casas à venda em Vargem Grande do Sul: imóveis disponíveis em 2026",
    "Casas à venda em Vargem Grande do Sul/SP com fotos, bairro e valor. Agende a visita pelo WhatsApp e compre com contrato feito por advogados.",
    CASAS_VENDA_PATH
  );
  const { data: casas = [], isLoading } = useImoveis(CASAS_VENDA_FILTROS);

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <div className="bg-primary-dark text-white page-hero">
        <div className="container text-center">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">Casas à venda em Vargem Grande do Sul</h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto mb-8">
            Estas são as casas à venda pela Nova Imobiliária em Vargem Grande do Sul/SP, com fotos, bairro e valor. Escolha uma,
            agende a visita pelo WhatsApp e compre com contrato feito por advogados.
          </p>
          <Button variant="accent" size="xl" asChild>
            <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="h-5 w-5" />
              Falar com um corretor
            </a>
          </Button>
          <p className="text-white/60 text-sm mt-4">WhatsApp (19) 99224-3434</p>
        </div>
      </div>

      <section className="section-padding bg-background">
        <div className="container">
          <ScrollReveal>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground text-center mb-10">Casas à venda disponíveis</h2>
          </ScrollReveal>
          {isLoading ? (
            <p className="text-center text-muted-foreground">Carregando imóveis...</p>
          ) : casas.length ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {casas.map((imovel) => (
                <PropertyCard key={imovel.id} imovel={imovel} />
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground">
              No momento não há casas à venda publicadas. Chame no WhatsApp: novos imóveis entram toda semana.
            </p>
          )}
          <p className="text-center text-sm text-muted-foreground mt-8">
            Procura apartamento, terreno ou imóvel comercial? Veja todos os{" "}
            <Link to="/imoveis?finalidade=venda" className="text-accent underline">imóveis à venda em Vargem Grande do Sul</Link>.
          </p>
        </div>
      </section>

      <section className="section-padding bg-muted/30">
        <div className="container">
          <ScrollReveal>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground text-center mb-10">Como comprar uma casa com a Nova</h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {etapas.map((e, i) => (
              <ScrollReveal key={e.title} delay={i * 80}>
                <div className="text-center">
                  <div className="h-16 w-16 rounded-2xl bg-accent/10 text-accent flex items-center justify-center mx-auto mb-4"><e.icon className="h-8 w-8" /></div>
                  <h3 className="font-semibold text-foreground">{e.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{e.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container">
          <ScrollReveal><h2 className="text-2xl md:text-3xl font-bold text-foreground text-center mb-10">Por que comprar com a Nova Imobiliária</h2></ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {diferenciais.map((d, i) => (
              <ScrollReveal key={d.title} delay={i * 80}>
                <div className="text-center">
                  <div className="h-14 w-14 rounded-2xl icon-gold flex items-center justify-center mx-auto mb-4"><d.icon className="h-7 w-7" /></div>
                  <h3 className="font-semibold text-foreground">{d.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{d.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-muted/30">
        <div className="container max-w-3xl">
          <ScrollReveal><h2 className="text-2xl md:text-3xl font-bold text-foreground text-center mb-8">Perguntas frequentes sobre comprar casa</h2></ScrollReveal>
          <div className="space-y-4">
            {faq.map((f) => (
              <div key={f.q} className="glass-card rounded-2xl p-6">
                <h3 className="font-semibold text-foreground mb-2">{f.q}</h3>
                <p className="text-sm text-muted-foreground">{f.a}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-muted-foreground text-center mt-10">
            Quer vender? <Link to="/anuncie" className="text-accent underline">Anuncie seu imóvel</Link> ou peça um{" "}
            <Link to="/avaliacao" className="text-accent underline">laudo de avaliação de imóvel</Link>. Procura aluguel? Veja as{" "}
            <Link to={ALUGUEL_PATH} className="text-accent underline">casas para alugar em Vargem Grande do Sul</Link>.
          </p>
        </div>
      </section>
    </div>
  );
}
