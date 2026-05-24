import Link from "next/link";
import Footer from "@/components/Footer";
import { EyeIcon, FlaskIcon, MapIcon, ToxicIcon } from "@/components/Icons";

export const metadata = {
  title: "Laboratório Pró Clínica | Análises Clínicas em Nova Petrópolis",
  description: "Exames clínicos, toxicológico e atendimento próximo em Nova Petrópolis. Conheça a história do Laboratório Pró Clínica e acesse seus resultados."
};

export default function HomePage() {
  return (
    <div className="home-page">
      <main id="conteudo">
        <section className="hero" id="inicio">
          <div className="container hero-layout">
            <div className="hero-copy" data-reveal="left">
              <p className="eyebrow">Análises clínicas em Nova Petrópolis</p>
              <h1>Confiança que acompanha a nossa comunidade há quase quatro décadas.</h1>
              <p className="hero-text">Exames clínicos realizados com cuidado, clareza e o atendimento próximo de quem conhece a cidade e as pessoas que vivem nela.</p>
              <div className="hero-actions">
                <a className="button button-primary" href="https://proclinicalaboratorio.com.br/resultados/" target="_blank" rel="noopener">Acessar resultados</a>
                <a className="button button-secondary" href="#contato">Falar com o laboratório</a>
              </div>
            </div>
            <div className="hero-media" data-reveal="right" aria-hidden="true">
              <img className="floating-tube" src="/assets/tubo-clinico-flutuante.png" alt="" />
            </div>
          </div>
        </section>

        <section className="quick-access" aria-label="Acessos rápidos">
          <div className="container quick-grid">
            <a className="quick-item" href="https://proclinicalaboratorio.com.br/resultados/" target="_blank" rel="noopener"><span className="quick-icon" aria-hidden="true"><EyeIcon /></span><strong>Resultados on-line</strong><span>Acesse seus exames pelo portal.</span></a>
            <Link className="quick-item" href="/exames"><span className="quick-icon" aria-hidden="true"><FlaskIcon /></span><strong>Exames e preparo</strong><span>Saiba como se orientar antes da coleta.</span></Link>
            <Link className="quick-item" href="/toxico"><span className="quick-icon" aria-hidden="true"><ToxicIcon /></span><strong>Exame toxicológico</strong><span>Horários de coleta e contato.</span></Link>
            <a className="quick-item" href="https://www.google.com/maps/search/?api=1&query=Laborat%C3%B3rio+Pr%C3%B3+Cl%C3%ADnica+Rua+Coronel+Alfredo+Steglich+68+Nova+Petr%C3%B3polis+RS" target="_blank" rel="noopener"><span className="quick-icon" aria-hidden="true"><MapIcon /></span><strong>Como chegar</strong><span>Rua Cel. Alfredo Steglich, 68.</span><span className="quick-link">Ver no Maps</span></a>
          </div>
        </section>

        <section className="section about" id="laboratorio">
          <div className="container split-layout">
            <div><p className="eyebrow">O laboratório</p><h2>Uma história construída em Nova Petrópolis.</h2></div>
            <div className="story-copy">
              <p>O Laboratório Pró Clínica foi fundado em 1986 por Rosângela Luedke, farmacêutica-bioquímica. Desde então, atende pacientes e profissionais de saúde da região com atenção cuidadosa em cada etapa do exame.</p>
              <p>Desde 2010, o laboratório está na Rua Coronel Alfredo Steglich, no Centro, em um espaço preparado para receber a comunidade com conforto e proximidade.</p>
              <div className="history-mark"><strong>Desde 1986</strong><span>Atendimento ligado à vida da cidade.</span></div>
              <Link className="text-link" href="/laboratorio">Conhecer a história e o cuidado com a qualidade</Link>
            </div>
          </div>
        </section>

        <section className="section services" id="exames">
          <div className="container">
            <div className="section-heading"><p className="eyebrow">Exames e serviços</p><h2>O que você precisa resolver hoje?</h2><p>Encontre rapidamente o serviço ou a orientação adequada. A lista completa de exames deve ser confirmada diretamente com o laboratório.</p></div>
            <div className="services-grid needs-grid">
              <Link className="service-card" href="/exames"><p className="card-kicker">Para pacientes</p><h3>Exames de rotina</h3><p>Conheça as áreas realizadas e as orientações publicadas para coleta.</p><span className="card-action">Ver exames e preparo</span></Link>
              <Link className="service-card highlighted" href="/toxico"><p className="card-kicker">Serviço em destaque</p><h3>Exame toxicológico</h3><p>Consulte horários de coleta e fale com o laboratório antes de se deslocar.</p><span className="card-action">Ver informações</span></Link>
              <Link className="service-card" href="/empresas"><p className="card-kicker">Para empresas</p><h3>Exames ocupacionais</h3><p>Informações para empresas com necessidade de exames de colaboradores.</p><span className="card-action">Conversar sobre atendimento</span></Link>
              <Link className="service-card" href="/empresas"><p className="card-kicker">Para empresas</p><h3>Coleta empresarial</h3><p>Solicite informações sobre atendimento a equipes em Nova Petrópolis e região.</p><span className="card-action">Solicitar contato</span></Link>
              <Link className="service-card" href="/duvidas"><p className="card-kicker">Orientações</p><h3>Preparo para coleta</h3><p>Veja informações sobre sangue, urina e urina de 24 horas.</p><span className="card-action">Ler orientações</span></Link>
              <a className="service-card results-card" href="https://proclinicalaboratorio.com.br/resultados/" target="_blank" rel="noopener"><p className="card-kicker">Portal do paciente</p><h3>Resultados on-line</h3><p>Acesse o portal disponibilizado pelo laboratório para consultar exames.</p><span className="card-action">Acessar resultados</span></a>
            </div>
          </div>
        </section>

        <section className="section business" id="empresas">
          <div className="container business-layout">
            <div className="business-copy"><p className="eyebrow">Para empresas</p><h2>Coletas para a rotina de saúde ocupacional da sua equipe.</h2><p>Empresas de Nova Petrópolis e região podem conversar com o laboratório sobre exames periódicos e necessidades de coleta para seus colaboradores.</p><Link className="button button-primary" href="/empresas">Conhecer atendimento para empresas</Link></div>
            <div className="quality-panel"><p className="eyebrow">Cuidado com a qualidade</p><p>O laboratório informa manter controle interno de qualidade e participação em ensaio de proficiência da Controllab em áreas de análises clínicas.</p><p className="panel-note">Informações técnicas apresentadas de forma clara, para que pacientes e empresas entendam o cuidado envolvido no serviço.</p></div>
          </div>
        </section>

        <section className="section faq-preview" id="duvidas">
          <div className="container faq-layout">
            <div><p className="eyebrow">Dúvidas frequentes</p><h2>Orientação antes da coleta.</h2><p className="section-support">Informações publicadas pelo Pró Clínica para ajudar no preparo. Em caso de dúvida sobre seu exame, fale com a equipe.</p><Link className="text-link" href="/duvidas">Ver todas as instruções de coleta</Link></div>
            <div className="faq-list">
              <details open><summary>Preciso estar em jejum para exame de sangue?</summary><p>O laboratório orienta jejum de 4, 8 ou 12 horas, conforme o exame. Confirme o tempo correto antes da coleta.</p></details>
              <details><summary>Posso tomar água antes da coleta?</summary><p>Para exame de sangue, o laboratório informa que água pode ser tomada de forma moderada antes da coleta.</p></details>
              <details><summary>Como consulto meus resultados?</summary><p>Os resultados podem ser acessados on-line pelo portal disponibilizado pelo laboratório.</p></details>
            </div>
          </div>
        </section>

        <section className="contact" id="contato">
          <div className="container contact-layout">
            <div className="contact-intro"><p className="eyebrow">Contato e localização</p><h2>Pró Clínica, no Centro de Nova Petrópolis.</h2><p>Para consultar preparo, coleta ou resultados, entre em contato diretamente com a equipe do laboratório.</p><a className="text-link on-dark" href="mailto:proclinica@royalnet.com.br">proclinica@royalnet.com.br</a></div>
            <address className="contact-card">
              <p><strong>Laboratório Pró Clínica</strong><br />Rua Coronel Alfredo Steglich, 68 - Sala 01<br />Centro, Nova Petrópolis - RS</p>
              <p><strong>Horário de atendimento</strong><br />Segunda a sexta: 7h às 12h e 13h30 às 18h.</p>
              <a href="tel:+555432811578">(54) 3281-1578</a>
              <a href="https://wa.me/5554992400995" target="_blank" rel="noopener">(54) 99240-0995 - WhatsApp</a>
              <a href="mailto:proclinica@royalnet.com.br">proclinica@royalnet.com.br</a>
              <a className="button button-primary" href="https://www.google.com/maps/search/?api=1&query=Laborat%C3%B3rio+Pr%C3%B3+Cl%C3%ADnica+Rua+Coronel+Alfredo+Steglich+68+Nova+Petr%C3%B3polis+RS" target="_blank" rel="noopener">Ver no mapa</a>
            </address>
          </div>
        </section>
      </main>
      <Footer homeLinks />
    </div>
  );
}
