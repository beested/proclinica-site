import Link from "next/link";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Dúvidas e Instruções de Coleta",
  description: "Instruções publicadas pelo Laboratório Pró Clínica para coleta de sangue, urina e urina de 24 horas."
};

export default function DuvidasPage() {
  return (
    <>
      <main id="conteudo">
        <section className="page-hero faq-hero">
          <div className="container faq-hero-layout">
            <div className="page-hero-content" data-reveal="left">
              <p className="eyebrow">Dúvidas e instruções</p><h1>Prepare-se para a coleta com tranquilidade.</h1>
              <p className="page-lead">As orientações abaixo foram publicadas pelo Laboratório Pró Clínica. Quando houver dúvida ou uma solicitação específica, confirme diretamente com a equipe.</p>
              <div className="page-actions"><a className="button button-primary" href="https://wa.me/5554992400995?text=Ol%C3%A1%2C%20tenho%20uma%20d%C3%BAvida%20sobre%20preparo%20ou%20coleta." target="_blank" rel="noopener">Tirar dúvida pelo WhatsApp</a><Link className="button button-secondary" href="/exames">Ver exames</Link></div>
            </div>
            <div className="faq-hero-visual" data-reveal="right" aria-label="Materiais de coleta e orientação"><img className="faq-hero-photo" src="/assets/hero-3d-laboratorio.jpg" alt="Tubos de coleta e materiais laboratoriais" /><img className="faq-hero-tube" src="/assets/tubo-clinico-flutuante.png" alt="" aria-hidden="true" /><div className="faq-hero-note"><span>Antes da coleta</span><strong>Jejum, água e medicações podem variar conforme o exame.</strong></div></div>
          </div>
        </section>
        <section className="faq-summary"><div className="container faq-summary-grid"><article><span>Jejum</span><strong>4, 8 ou 12 horas</strong><p>O tempo depende do exame solicitado.</p></article><article><span>Água</span><strong>Com moderação</strong><p>Para exame de sangue, água pode ser tomada de forma moderada.</p></article><article><span>Urina</span><strong>Higiene e frasco correto</strong><p>Siga a orientação de coleta e encaminhe ao laboratório.</p></article></div></section>
        <section className="content-section alt">
          <div className="container faq-layout">
            <div><p className="eyebrow">Coleta de sangue</p><h2>Dúvidas frequentes.</h2><p className="section-support">Use estas respostas como orientação inicial. Para qualquer exame específico, confirme com a equipe.</p></div>
            <div className="faq-list">
              <details open><summary>Quanto tempo de jejum é necessário?</summary><p>O laboratório orienta jejum de 4, 8 ou 12 horas conforme o exame. Confirme a orientação aplicável ao seu pedido.</p></details>
              <details><summary>Posso tomar água?</summary><p>Para exame de sangue, água pode ser tomada de forma moderada antes da coleta.</p></details>
              <details><summary>Posso fazer exercício ou fumar antes?</summary><p>O laboratório orienta não fazer exercícios nem fumar antes da coleta de sangue.</p></details>
              <details><summary>E os medicamentos?</summary><p>Medicamentos devem ser tomados conforme orientação médica antes da coleta.</p></details>
            </div>
          </div>
        </section>
        <section className="content-section">
          <div className="container">
            <div className="section-heading"><p className="eyebrow">Coleta de urina</p><h2>Orientações para entregar a amostra corretamente.</h2></div>
            <div className="preparation-list faq-preparation-grid">
              <article className="preparation-card"><h3>Exame de urina</h3><ul><li>Lavar, enxaguar e secar a região genital.</li><li>Desprezar o jato inicial e coletar o jato médio, desprezando o jato final.</li><li>Fechar bem o frasco e levar ao laboratório o quanto antes.</li><li>Se o tempo até a entrega superar 2 horas, refrigerar; o laboratório informa tolerância máxima de até 4 horas.</li></ul></article>
              <article className="preparation-card"><h3>Urina de 24 horas</h3><ul><li>Utilizar frasco específico sob orientação do laboratório.</li><li>Ao acordar, desprezar a primeira urina do dia e iniciar a coleta a partir da próxima micção.</li><li>Guardar toda a urina durante 24 horas no mesmo recipiente e manter refrigerada.</li><li>Ao concluir, encaminhar imediatamente ao laboratório.</li></ul></article>
              <article className="preparation-card"><h3>Observações para urina</h3><ul><li>O laboratório orienta não manter relação sexual nas 48 horas anteriores à coleta.</li><li>Evitar coleta no período menstrual, salvo orientação médica.</li><li>Para crianças que usam fraldas, solicite orientação sobre coletor infantil.</li></ul></article>
            </div>
          </div>
        </section>
        <section className="info-band"><div className="container info-band-layout"><div><h2>Ainda ficou alguma dúvida?</h2><p>Fale com a equipe antes de vir e confirme a orientação correta para o seu exame.</p></div><a className="button" href="https://wa.me/5554992400995?text=Ol%C3%A1%2C%20preciso%20confirmar%20uma%20orienta%C3%A7%C3%A3o%20de%20coleta." target="_blank" rel="noopener">Perguntar no WhatsApp</a></div></section>
      </main>
      <Footer />
    </>
  );
}
