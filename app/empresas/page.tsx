import Footer from "@/components/Footer";
import Link from "next/link";

export const metadata = {
  title: "Atendimento para Empresas",
  description: "Converse com o Laboratório Pró Clínica sobre exames clínicos e necessidades de atendimento para colaboradores em Nova Petrópolis e região."
};

export default function EmpresasPage() {
  return (
    <>
      <main id="conteudo">
        <section className="page-hero business-hero">
          <div className="container business-hero-layout">
            <div className="page-hero-content" data-reveal="left">
              <p className="eyebrow">Para empresas</p><h1>Atendimento para a saúde ocupacional da sua equipe.</h1>
              <p className="page-lead">Empresas de Nova Petrópolis e região podem conversar com o Pró Clínica sobre exames clínicos para colaboradores e necessidades de atendimento ligadas à sua rotina.</p>
              <div className="page-actions"><a className="button button-primary" href="https://wa.me/5554992400995?text=Ol%C3%A1%2C%20gostaria%20de%20informa%C3%A7%C3%B5es%20para%20atendimento%20da%20minha%20empresa." target="_blank" rel="noopener">Solicitar informações</a><a className="button button-secondary" href="tel:+555432811578">Ligar para o laboratório</a></div>
            </div>
            <div className="business-hero-visual" data-reveal="right" aria-label="Atendimento laboratorial para empresas">
              <img className="business-hero-photo" src="/assets/hero-laboratorio.jpg" alt="Profissional em ambiente de laboratório preparando amostras" />
              <img className="business-hero-card-image" src="/assets/hero-3d-laboratorio.jpg" alt="Tubos de coleta e materiais laboratoriais" />
              <div className="business-hero-note"><span>Empresas</span><strong>Organize exames, horários e orientações com contato direto.</strong></div>
            </div>
          </div>
        </section>
        <section className="content-section alt">
          <div className="container">
            <div className="section-heading"><p className="eyebrow">Necessidades empresariais</p><h2>Um contato direto para organizar o atendimento.</h2><p>O laboratório pode orientar a empresa conforme os exames necessários e a disponibilidade do serviço. Confirme as condições diretamente com a equipe.</p></div>
            <div className="business-service-grid">
              <article className="business-service-card"><span>01</span><h3>Exames ocupacionais</h3><p>Consulte atendimento para exames admissionais, demissionais ou periódicos solicitados pela empresa.</p></article>
              <article className="business-service-card highlighted"><span>02</span><h3>Exame toxicológico</h3><p>O laboratório informa coleta em horários específicos para este exame.</p><Link className="text-link" href="/toxico">Ver horários e orientações</Link></article>
              <article className="business-service-card"><span>03</span><h3>Atendimento a colaboradores</h3><p>Converse sobre a melhor forma de orientar sua equipe conforme a demanda e disponibilidade.</p></article>
            </div>
          </div>
        </section>
        <section className="business-flow">
          <div className="container business-flow-layout">
            <div><p className="eyebrow">Como funciona</p><h2>Da solicitação ao atendimento, sem complicar a rotina.</h2><p className="section-support">Cada empresa pode ter necessidades diferentes. O contato inicial ajuda a alinhar exames, volume, preparo e horários.</p></div>
            <div className="business-flow-list">
              <article><span>1</span><div><h3>Envie sua necessidade</h3><p>Informe quais exames ou tipos de atendimento sua empresa precisa organizar.</p></div></article>
              <article><span>2</span><div><h3>Receba orientação</h3><p>A equipe confirma disponibilidade, preparo e pontos importantes para os colaboradores.</p></div></article>
              <article><span>3</span><div><h3>Combine o atendimento</h3><p>Defina horários, prazos e encaminhamentos diretamente com o laboratório.</p></div></article>
            </div>
          </div>
        </section>
        <section className="content-section"><div className="container content-grid"><div><p className="eyebrow">Qualidade</p><h2>Informações que apoiam a decisão da empresa.</h2></div><div className="rich-text"><p>O Pró Clínica informa realizar análises nas áreas de Bioquímica, Hematologia, Microbiologia, Parasitologia e Urinálise.</p><p>Também informa possuir Sistema de Controle Interno de Qualidade e participar do Ensaio de Proficiência da Controllab desde 2008 em áreas laboratoriais.</p><p><strong>Para propostas, abrangência do atendimento e prazos, solicite informações diretamente ao laboratório.</strong></p></div></div></section>
        <section className="info-band"><div className="container info-band-layout"><div><h2>Vamos organizar o atendimento da sua empresa?</h2><p>Envie sua necessidade e receba orientação sobre exames, preparo e disponibilidade.</p></div><a className="button" href="https://wa.me/5554992400995?text=Ol%C3%A1%2C%20quero%20organizar%20atendimento%20para%20minha%20empresa." target="_blank" rel="noopener">Solicitar pelo WhatsApp</a></div></section>
      </main>
      <Footer />
    </>
  );
}
