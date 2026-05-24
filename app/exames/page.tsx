import Link from "next/link";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Exames e Serviços",
  description: "Áreas de exames realizados pelo Laboratório Pró Clínica e orientações oficiais para coleta de sangue e urina."
};

export default function ExamesPage() {
  return (
    <>
      <main id="conteudo">
        <section className="page-hero exams-hero">
          <div className="container exams-hero-layout">
            <div className="page-hero-content" data-reveal="left">
              <p className="eyebrow">Exames e serviços</p><h1>Orientação clara antes da sua coleta.</h1>
              <p className="page-lead">O Pró Clínica realiza análises em diferentes áreas laboratoriais. Para saber se um exame específico é realizado e confirmar o preparo correto, entre em contato antes de vir.</p>
              <div className="page-actions"><a className="button button-primary" href="https://wa.me/5554992400995?text=Ol%C3%A1%2C%20gostaria%20de%20confirmar%20um%20exame%20e%20o%20preparo%20necess%C3%A1rio." target="_blank" rel="noopener">Consultar pelo WhatsApp</a><Link className="button button-secondary" href="/duvidas">Ver instruções</Link></div>
            </div>
            <div className="exams-hero-visual" data-reveal="right" aria-label="Materiais usados em análises clínicas">
              <img className="exams-hero-photo" src="/assets/hero-3d-laboratorio.jpg" alt="Tubos de coleta e materiais laboratoriais" />
              <img className="exams-hero-tube" src="/assets/tubo-clinico-flutuante.png" alt="" aria-hidden="true" />
              <div className="exams-hero-card"><span>Antes de vir</span><strong>Confirme o exame, o preparo e o horário de coleta.</strong></div>
            </div>
          </div>
        </section>
        <section className="content-section alt">
          <div className="container">
            <div className="section-heading"><p className="eyebrow">Áreas realizadas</p><h2>Análises clínicas informadas pelo laboratório.</h2></div>
            <div className="exam-grid">
              <article className="exam-card"><span className="exam-icon">BQ</span><h3>Bioquímica</h3><p>Análises em amostras biológicas para avaliação clínica.</p></article>
              <article className="exam-card"><span className="exam-icon">HE</span><h3>Hematologia</h3><p>Exames relacionados ao sangue e seus componentes.</p></article>
              <article className="exam-card"><span className="exam-icon">MI</span><h3>Microbiologia</h3><p>Análises voltadas à investigação de microrganismos.</p></article>
              <article className="exam-card"><span className="exam-icon">PA</span><h3>Parasitologia</h3><p>Exames destinados à identificação de parasitas.</p></article>
              <article className="exam-card"><span className="exam-icon">UR</span><h3>Urinálise</h3><p>Análises laboratoriais realizadas em amostras de urina.</p></article>
              <article className="exam-card highlighted"><span className="exam-icon">TO</span><h3>Toxicológico</h3><p>Consulte horários de coleta e orientações antes do atendimento.</p><Link className="text-link" href="/toxico">Ver informações do toxicológico</Link></article>
            </div>
          </div>
        </section>
        <section className="exam-steps">
          <div className="container exam-steps-layout">
            <div><p className="eyebrow">Como se preparar</p><h2>Três passos para chegar com segurança.</h2></div>
            <div className="step-list">
              <article><span>1</span><h3>Confirme o exame</h3><p>Entre em contato para saber se o exame é realizado e quais documentos levar.</p></article>
              <article><span>2</span><h3>Confira o preparo</h3><p>Jejum, medicações e orientações de coleta podem variar conforme o pedido.</p></article>
              <article><span>3</span><h3>Venha no horário</h3><p>Alguns serviços têm horário específico de coleta. Confirme antes de se deslocar.</p></article>
            </div>
          </div>
        </section>
        <section className="content-section">
          <div className="container content-grid">
            <div><p className="eyebrow">Preparo</p><h2>Orientações publicadas pelo Pró Clínica.</h2><p className="section-support">O preparo pode variar conforme o exame solicitado. Confirme diretamente com o laboratório.</p></div>
            <div className="preparation-list">
              <article className="preparation-card"><h3>Exame de sangue</h3><ul><li>Observar jejum de 4, 8 ou 12 horas, conforme orientação do laboratório.</li><li>Não fazer exercícios nem fumar antes da coleta.</li><li>Água pode ser tomada de forma moderada antes da coleta.</li><li>Medicamentos devem seguir orientação médica.</li></ul></article>
              <article className="preparation-card"><h3>Exame de urina</h3><ul><li>Realizar a higiene da região genital antes da coleta.</li><li>Desprezar o jato inicial e coletar o jato médio.</li><li>Fechar bem o frasco e encaminhar ao laboratório o quanto antes.</li></ul></article>
            </div>
          </div>
        </section>
        <section className="info-band"><div className="container info-band-layout"><div><h2>Tem dúvida sobre um exame específico?</h2><p>A equipe pode confirmar disponibilidade, preparo e melhor horário de coleta.</p></div><a className="button" href="https://wa.me/5554992400995?text=Ol%C3%A1%2C%20tenho%20d%C3%BAvida%20sobre%20um%20exame." target="_blank" rel="noopener">Falar no WhatsApp</a></div></section>
      </main>
      <Footer />
    </>
  );
}
