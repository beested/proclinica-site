import Link from "next/link";
import Footer from "@/components/Footer";

export const metadata = {
  title: "O Laboratório",
  description: "Conheça a história do Laboratório Pró Clínica, presente em Nova Petrópolis desde 1986, e seu cuidado com a qualidade dos exames."
};

export default function LaboratorioPage() {
  return (
    <>
      <main id="conteudo">
        <section className="page-hero lab-hero">
          <div className="container lab-hero-layout">
            <div className="page-hero-content" data-reveal="left">
              <p className="eyebrow">O laboratório</p>
              <h1>Uma história que começou em Nova Petrópolis.</h1>
              <p className="page-lead">O Pró Clínica nasceu em 1986 e segue atendendo a comunidade local com proximidade, responsabilidade e cuidado em cada exame.</p>
            </div>
            <div className="lab-composition" data-reveal="right" aria-label="Composição com imagens do laboratório">
              <img className="lab-composition-main" src="/assets/hero-laboratorio.jpg" alt="Profissional manipulando amostras em ambiente de laboratório" />
              <img className="lab-composition-card" src="/assets/hero-3d-laboratorio.jpg" alt="Tubos de coleta e materiais laboratoriais em composição clara" />
              <img className="lab-composition-tube" src="/assets/tubo-clinico-flutuante.png" alt="" aria-hidden="true" />
              <div className="lab-composition-note"><span>Desde 1986</span><strong>Atendimento local em análises clínicas</strong></div>
            </div>
          </div>
        </section>
        <section className="content-section">
          <div className="container content-grid">
            <div><p className="eyebrow">História</p><h2>Da formação ao laboratório próprio.</h2></div>
            <div className="rich-text">
              <p>Rosângela Luedke formou-se em Farmácia/Bioquímica em 1983. Após experiências em laboratório hospitalar, em Novo Hamburgo e no Sindicato dos Trabalhadores Rurais de Nova Petrópolis, abriu seu próprio laboratório em junho de 1986.</p>
              <p>O Laboratório Pró Clínica começou na Rua Frederico Michaelsen, passou pela Avenida 15 de Novembro e, desde 2010, atende no endereço atual: Rua Coronel Alfredo Steglich, 68, Sala 01, no Centro.</p>
              <p>A trajetória do laboratório está ligada à vida da cidade: atender pacientes e apoiar profissionais de saúde e empresas com análises clínicas feitas com atenção e relacionamento próximo.</p>
            </div>
          </div>
        </section>
        <section className="content-section alt">
          <div className="container">
            <div className="section-heading"><p className="eyebrow">Qualidade</p><h2>Cuidado acompanhado por controle técnico.</h2><p>O laboratório informa manter Sistema de Controle Interno de Qualidade e participar, desde 2008, do Ensaio de Proficiência da Controllab em áreas de análises clínicas.</p></div>
            <div className="feature-grid">
              <article className="feature-card"><h3>Controle interno</h3><p>Acompanhamento dos processos de análise informado pelo laboratório.</p></article>
              <article className="feature-card"><h3>Controllab</h3><p>Participação informada para Bioquímica, Hematologia, Microscopia, Urinálise e Parasitologia.</p></article>
              <article className="feature-card"><h3>Atendimento local</h3><p>Uma relação construída com pacientes, médicos e a comunidade de Nova Petrópolis.</p></article>
            </div>
          </div>
        </section>
        <section className="info-band">
          <div className="container info-band-layout"><div><h2>Precisa realizar um exame?</h2><p>Consulte as orientações de coleta ou fale com a equipe.</p></div><Link className="button" href="/exames">Ver exames e preparo</Link></div>
        </section>
      </main>
      <Footer />
    </>
  );
}
