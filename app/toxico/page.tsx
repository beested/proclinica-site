import Footer from "@/components/Footer";

export const metadata = {
  title: "Exame Toxicológico em Nova Petrópolis",
  description: "Informações e horários de coleta para exame toxicológico no Laboratório Pró Clínica, em Nova Petrópolis."
};

export default function ToxicoPage() {
  return (
    <>
      <main id="conteudo">
        <section className="page-hero">
          <div className="container page-hero-content" data-reveal="left">
            <p className="eyebrow">Exame toxicológico</p><h1>Coleta em Nova Petrópolis com contato direto.</h1>
            <p className="page-lead">O Pró Clínica informa horários específicos para a coleta do exame toxicológico. Confirme documentação, valor vigente e demais orientações diretamente com a equipe antes do atendimento.</p>
            <div className="page-actions"><a className="button button-primary" href="https://wa.me/5554992400995?text=Ol%C3%A1%2C%20gostaria%20de%20informa%C3%A7%C3%B5es%20sobre%20o%20exame%20toxicol%C3%B3gico." target="_blank" rel="noopener">Consultar pelo WhatsApp</a><a className="button button-secondary" href="tel:+555432811578">Ligar para o laboratório</a></div>
          </div>
        </section>
        <section className="content-section alt">
          <div className="container content-grid">
            <div><p className="eyebrow">Horários de coleta</p><h2>Planeje seu atendimento.</h2></div>
            <div className="preparation-list"><article className="preparation-card"><h3>Manhã</h3><p>7h às 11h30</p></article><article className="preparation-card"><h3>Tarde</h3><p>13h30 às 16h30</p></article><p className="section-support">Horários apresentados conforme informação publicada pelo laboratório. Confirme antes de se deslocar.</p></div>
          </div>
        </section>
        <section className="content-section">
          <div className="container">
            <div className="section-heading"><p className="eyebrow">Antes de vir</p><h2>Tenha a orientação adequada para sua necessidade.</h2><p>O exame toxicológico pode estar relacionado a diferentes finalidades, como demandas profissionais. A equipe do laboratório pode informar o procedimento aplicável ao seu caso.</p></div>
            <div className="feature-grid"><article className="feature-card"><h3>Confirme o atendimento</h3><p>Entre em contato para confirmar horário e informações necessárias.</p></article><article className="feature-card"><h3>Localização central</h3><p>Rua Coronel Alfredo Steglich, 68 - Sala 01, Centro.</p></article><article className="feature-card"><h3>Resultados</h3><p>Acesse seus exames pelo portal on-line quando disponibilizados.</p></article></div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
