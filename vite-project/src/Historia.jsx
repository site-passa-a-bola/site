import React from "react";
import heroImg from "./assets/hero.jpg";

export default function Historia() {
  return (
    <main className="history">
      {/* Banner com gradiente roxo -> amarelo */}
      <section
        className="history__banner"
        style={{ backgroundImage: `url(${heroImg})` }}
        role="img"
        aria-label="Gramado de futebol com bola e chuteiras"
      >
        <div className="container history__banner_inner">
          <h2 className="history__title">Nossa História</h2>
          <p className="history__subtitle">
            Acompanhe a trajetória do futebol feminino brasileiro e as conquistas que
            moldaram nossa paixão pelo esporte
          </p>
        </div>
      </section>

      {/* CONTEÚDO */}
      <section className="container history__content">
        {/* >>> BLOCO: História do Passa a Bola <<< */}
        <article className="ppb__intro">
          <h3 className="ppb__title">A História do Passa a Bola</h3>
          <p className="ppb__text">
            O <strong>Passa a Bola</strong> nasceu para dar <em>voz e palco</em> ao futebol feminino
            brasileiro. Começamos registrando resultados, contando histórias de jogadoras
            e mapeando equipes — e viramos um ponto de encontro entre atletas, times e fãs.
          </p>
          <p className="ppb__text">
            Evoluímos para uma plataforma comunitária: organizamos calendários, publicamos
            notícias, abrimos inscrições e conectamos projetos. O objetivo é <strong>visibilidade
            com organização e acolhimento</strong>, ajudando a tirar ideias do papel e manter a chama
            acesa em cada cidade.
          </p>
        </article>

        {/* Chamada forte */}
        <h3 className="history__lead">
          O futebol feminino é uma história de resistência, paixão e muita bola no<br />
          pé.
        </h3>

        {/* Dois cards introdutórios */}
        <div className="history__grid2">
          <article className="hcard">
            <h4 className="hcard__title">Os Primeiros Passos</h4>
            <p>
              <strong>Desde</strong> o final do século XIX, as mulheres já batiam bola, mesmo
              com olhares tortos da sociedade. Na Inglaterra, rolavam partidas desde 1895.
            </p>
            <p>
              Durante a Primeira Guerra Mundial, com os homens no front, equipes femininas
              lotaram estádios — o Dick, Kerr’s Ladies virou fenômeno.
            </p>
          </article>

          <article className="hcard">
            <h4 className="hcard__title">O Baque do Machismo</h4>
            <p>
              <strong>Mas</strong> em 1921, a FA (Federação Inglesa) baniu o futebol feminino de
              seus gramados, chamando-o de “inadequado para mulheres”. Muitos países copiaram.
            </p>
            <p>Décadas depois, essas barreiras começaram a cair.</p>
          </article>
        </div>

        {/* ==== A Luta Brasileira (visual novo) ==== */}
        <section className="br">
          <div className="br__wrap">
            <header className="br__header">
              <span className="br__tag">Brasil</span>
              <h4 className="br__title">A Luta Brasileira</h4>
              <p className="br__subtitle">Do veto ao protagonismo</p>
            </header>

            <div className="br__grid">
              {/* História (lado esquerdo) */}
              <div className="br__story">
                <p className="br__p br__drop">
                  Em <strong>1941</strong>, normas do Conselho Nacional de Desportos empurraram
                  o futebol feminino para a margem: o esporte foi considerado “inadequado” às
                  mulheres. O jogo resistiu na <strong>várzea</strong> e em exibições, entre preconceito e
                  ausência de estrutura — mas não parou.
                </p>
                <p className="br__p">
                  A <strong>revogação</strong> chega em <strong>1979</strong>. Nos anos seguintes, federações estaduais
                  criam torneios, a Seleção ganha calendário (ainda irregular) e surge uma
                  geração que atravessa a década de 1990 até os <strong>pódios</strong> dos anos 2000: pratas
                  olímpicas (2004 e 2008) e vice mundial (2007).
                </p>
                <div className="br__quote">
                  Do veto ao protagonismo: o futebol feminino brasileiro cresceu na marra —
                  hoje constrói um futuro mais justo, <em>dentro e fora de campo</em>.
                </div>
              </div>

              {/* Timeline (lado direito) */}
              <aside className="br__timeline" aria-label="Linha do tempo no Brasil">
                <div className="br__item">
                  <div className="br__year">1941</div>
                  <p className="br__text">CND restringe modalidades; futebol feminino fica vetado.</p>
                </div>
                <div className="br__item">
                  <div className="br__year">1979</div>
                  <p className="br__text">Proibição revogada. Recomeço em ligas e seleções.</p>
                </div>
                <div className="br__item">
                  <div className="br__year">1990s</div>
                  <p className="br__text">Brasil em Copas e Olimpíadas; base ainda frágil.</p>
                </div>
                <div className="br__item">
                  <div className="br__year">2004–08</div>
                  <p className="br__text">Pratas olímpicas; visibilidade explode.</p>
                </div>
                <div className="br__item">
                  <div className="br__year">2013</div>
                  <p className="br__text">Nasce o Brasileirão Feminino; calendário nacional.</p>
                </div>
                <div className="br__item">
                  <div className="br__year">2019</div>
                  <p className="br__text">Clubes nacionais passam a ter equipes femininas.</p>
                </div>
                <div className="br__item">
                  <div className="br__year">2020</div>
                  <p className="br__text">CBF avança em diárias e premiações para seleções.</p>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Linha do tempo geral (mantida) */}
        <h4 className="timeline__title">A Luta Continua</h4>
        <div className="timeline">
          <article className="tcard">
            <div className="tcard__year">2024</div>
            <h5 className="tcard__title">Hoje, mesmo com desafios, a luta segue:</h5>
            <p className="tcard__text">
              mais visibilidade, mais investimento, mais respeito. E mais meninas sonhando com
              objetivos que mudam vidas.
            </p>
          </article>

          <article className="tcard">
            <div className="tcard__year">2019</div>
            <h5 className="tcard__title">Clubes com equipes femininas</h5>
            <p className="tcard__text">
              A CBF passa a exigir times femininos dos clubes em competições nacionais, acelerando
              a estruturação da modalidade.
            </p>
          </article>

          <article className="tcard">
            <div className="tcard__year">2013</div>
            <h5 className="tcard__title">Criação do Brasileirão Feminino</h5>
            <p className="tcard__text">
              Um campeonato nacional com divisões de acesso muda o patamar de calendário e visibilidade.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}
