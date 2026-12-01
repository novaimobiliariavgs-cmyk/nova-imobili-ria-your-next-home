import { useEffect, useState } from "react";
import {
  MessageCircle, Scale, MapPin, Star, Megaphone, UserCheck, FileSignature, ClipboardCheck, Wallet, ShieldCheck, Phone,
} from "lucide-react";
import { useSEO } from "@/hooks/useSEO";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ScrollReveal";
import { useCreateLead } from "@/hooks/useLeads";
import { CIDADES_TEXTO } from "@/data/servicos";
import { origemLead, trackEvent, veioDeAnuncio } from "@/lib/tracking";
import { toast } from "sonner";

const WHATSAPP = "5519992243434";
const MSG_SITE = "Olá! Vim pelo site e tenho um imóvel para alugar ou vender. Gostaria de saber como funciona.";
const MSG_ANUNCIO = "Olá! Vi o anúncio da Nova e tenho um imóvel para alugar ou vender. Gostaria de saber como funciona.";
const AVALIACOES_GOOGLE = "https://search.google.com/local/reviews?placeid=ChIJf5_2SRcryJQRF4HOVYsNIe4";

const confianca = [
  { icon: Scale, text: "Sócios advogados" },
  { icon: MapPin, text: "Escritório no Centro de Vargem Grande do Sul" },
  { icon: Star, text: "Avaliada no Google", href: AVALIACOES_GOOGLE },
];

const cuidamos = [
  { icon: Megaphone, title: "Divulgação", desc: "Anunciamos o imóvel e atendemos os interessados por você." },
  { icon: UserCheck, title: "Análise do inquilino", desc: "Consultamos o cadastro do interessado e do fiador antes de fechar." },
  { icon: FileSignature, title: "Contrato seguro", desc: "Contrato elaborado e revisado com acompanhamento jurídico, conforme a Lei do Inquilinato." },
  { icon: ClipboardCheck, title: "Vistoria com fotos", desc: "Registro do estado do imóvel na entrada e na saída do inquilino." },
  { icon: Wallet, title: "Cobrança e repasse", desc: "Cobramos o aluguel todo mês e repassamos o valor para você." },
  { icon: ShieldCheck, title: "Atrasos", desc: "Em caso de atraso, fazemos a cobrança e, se preciso, o caso segue para as medidas legais." },
];

const passos = [
  { title: "Chame no WhatsApp", desc: "Conte sobre o imóvel: endereço, tipo e se quer alugar ou vender." },
  { title: "Avaliação do valor", desc: "Indicamos o valor de aluguel ou de venda de acordo com o mercado da região." },
  { title: "Divulgação e contrato", desc: "Divulgamos, analisamos o interessado e preparamos o contrato." },
  { title: "A Nova cuida do resto", desc: "Na administração, cuidamos da cobrança, do repasse e de qualquer problema com o inquilino." },
];

/** Depoimentos reais e autorizados. Enquanto estiver vazio, a seção não aparece. */
const depoimentos: { nome: string; texto: string }[] = [];

const faq = [
  { q: "Quanto custa a administração?", a: "O valor é sob consulta e depende do imóvel e do aluguel. Chame no WhatsApp que explicamos sem compromisso." },
  { q: "E se o inquilino atrasar o aluguel?", a: "Fazemos a cobrança e acompanhamos o caso. Se for preciso, ele segue para as medidas legais, com acompanhamento jurídico." },
  { q: "Preciso ir até o escritório?", a: "Não. O atendimento pode ser todo pelo WhatsApp, com assinatura digital, ou no escritório, na Rua Saldanha Marinho, 570, Centro, Vargem Grande do Sul." },
  { q: "Vocês também vendem imóveis?", a: "Sim. Avaliamos, divulgamos e acompanhamos a negociação e a documentação até a escritura." },
  { q: "Atendem quais cidades?", a: `Atendemos ${CIDADES_TEXTO}.` },
];

export default function AnunciePage() {
  useSEO(
    "Anuncie seu Imóvel em Vargem Grande do Sul | Nova Imobiliária",
    "Tem imóvel para alugar ou vender em Vargem Grande do Sul e região? A Nova anuncia, analisa o inquilino, faz contrato e vistoria, cobra e repassa o aluguel.",
    "/anuncie"
  );
  const createLead = useCreateLead();
  const [form, setForm] = useState({ nome: "", telefone: "", finalidade: "", bairro: "" });
  const [msg, setMsg] = useState(MSG_SITE);

  useEffect(() => {
    if (veioDeAnuncio()) setMsg(MSG_ANUNCIO);
  }, []);

  const whatsapp = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.nome.trim() || !form.telefone.trim()) {
      toast.error("Preencha nome e telefone");
      return;
    }
    try {
      await createLead.mutateAsync({
        nome: form.nome,
        telefone: form.telefone,
        tipo: "proprietario",
        origem: origemLead(),
        mensagem: `Finalidade: ${form.finalidade || "N/A"}, Bairro/cidade: ${form.bairro || "N/A"}. Pediu retorno por telefone.`,
      });
      trackEvent("lead");
      toast.success("Recebemos seus dados! Vamos te chamar em breve.");
      setForm({ nome: "", telefone: "", finalidade: "", bairro: "" });
    } catch {
      toast.error("Erro ao enviar. Tente novamente.");
    }
  };

  const BotaoWhats = ({ texto = "Quero anunciar meu imóvel" }: { texto?: string }) => (
    <Button variant="accent" size="xl" asChild>
      <a href={whatsapp} target="_blank" rel="noopener noreferrer">
        <MessageCircle className="h-5 w-5" />
        {texto}
      </a>
    </Button>
  );

  return (
    <div>
      <div className="bg-primary-dark text-white page-hero">
        <div className="container text-center">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">Tem um imóvel para alugar ou vender? A Nova cuida de tudo.</h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto mb-8">
            Em Vargem Grande do Sul e região, anunciamos, analisamos o inquilino, fazemos contrato e vistoria, cobramos o aluguel
            e repassamos para você, com acompanhamento jurídico.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
            <BotaoWhats />
            <a href="#retorno" className="text-white/80 underline text-sm">Prefiro que me liguem</a>
          </div>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mt-8 text-sm text-white/80">
            {confianca.map((c) =>
              c.href ? (
                <a key={c.text} href={c.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 underline">
                  <c.icon className="h-4 w-4" />{c.text}
                </a>
              ) : (
                <span key={c.text} className="flex items-center gap-2"><c.icon className="h-4 w-4" />{c.text}</span>
              )
            )}
          </div>
        </div>
      </div>

      <section className="section-padding bg-background">
        <div className="container">
          <ScrollReveal>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground text-center mb-3">O que a Nova faz pelo seu imóvel</h2>
            <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-10">Na administração completa, você recebe o aluguel e a gente cuida do resto.</p>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {cuidamos.map((c, i) => (
              <ScrollReveal key={c.title} delay={i * 60}>
                <div className="h-full rounded-xl border border-border bg-card p-6">
                  <div className="h-12 w-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center mb-4"><c.icon className="h-6 w-6" /></div>
                  <h3 className="font-semibold text-foreground mb-1">{c.title}</h3>
                  <p className="text-sm text-muted-foreground">{c.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-muted/30">
        <div className="container">
          <ScrollReveal><h2 className="text-2xl md:text-3xl font-bold text-foreground text-center mb-10">Como funciona</h2></ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {passos.map((p, i) => (
              <ScrollReveal key={p.title} delay={i * 80}>
                <div className="text-center">
                  <div className="h-12 w-12 rounded-full bg-primary text-primary-foreground font-bold flex items-center justify-center mx-auto mb-4">{i + 1}</div>
                  <h3 className="font-semibold text-foreground">{p.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{p.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <div className="text-center mt-10"><BotaoWhats texto="Falar com a Nova agora" /></div>
        </div>
      </section>

      {depoimentos.length > 0 && (
        <section className="section-padding bg-background">
          <div className="container max-w-4xl">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground text-center mb-10">Quem já confia na Nova</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {depoimentos.map((d) => (
                <blockquote key={d.nome} className="rounded-xl border border-border bg-card p-6">
                  <p className="text-foreground">"{d.texto}"</p>
                  <footer className="text-sm text-muted-foreground mt-3">{d.nome}</footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section-padding bg-background">
        <div className="container max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground text-center mb-8">Perguntas frequentes</h2>
          <div className="space-y-4">
            {faq.map((f) => (
              <div key={f.q} className="rounded-xl border border-border bg-card p-6">
                <h3 className="font-semibold text-foreground mb-2">{f.q}</h3>
                <p className="text-sm text-muted-foreground">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="retorno" className="section-padding bg-muted/30 scroll-mt-20">
        <div className="container max-w-xl">
          <div className="glass-card rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-2">
              <Phone className="h-5 w-5 text-accent" />
              <h2 className="text-xl font-bold text-foreground">Prefere que a gente te chame?</h2>
            </div>
            <p className="text-sm text-muted-foreground mb-6">Deixe seu nome e telefone. Retornamos no horário comercial.</p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="text" placeholder="Seu nome *" value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} className="w-full h-11 rounded-lg border border-input bg-background px-4 text-sm" required />
              <input type="tel" placeholder="Seu telefone com DDD *" value={form.telefone} onChange={(e) => setForm({ ...form, telefone: e.target.value })} className="w-full h-11 rounded-lg border border-input bg-background px-4 text-sm" required />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <select value={form.finalidade} onChange={(e) => setForm({ ...form, finalidade: e.target.value })} className="h-11 rounded-lg border border-input bg-background px-4 text-sm">
                  <option value="">Quero...</option>
                  <option value="aluguel">Alugar meu imóvel</option>
                  <option value="venda">Vender meu imóvel</option>
                </select>
                <input type="text" placeholder="Bairro ou cidade" value={form.bairro} onChange={(e) => setForm({ ...form, bairro: e.target.value })} className="h-11 rounded-lg border border-input bg-background px-4 text-sm" />
              </div>
              <Button type="submit" variant="accent" size="lg" className="w-full" disabled={createLead.isPending}>
                {createLead.isPending ? "Enviando..." : "Quero que me liguem"}
              </Button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
