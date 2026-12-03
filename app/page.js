"use client";

import Link from "next/link";

const highlights = [
  {
    number: "01",
    icon: "✦",
    title: "Patrimonio histórico",
    text: "La memoria de la ciudad se expresa en sus calles, plazas, templos y arquitectura de herencia andina y colonial.",
    tag: "HISTORIA Y ARQUITECTURA"
  },
  {
    number: "02",
    icon: "☼",
    title: "Tradiciones vivas",
    text: "Celebraciones, música, danzas, gastronomía y saberes transmitidos entre generaciones mantienen viva la identidad cusqueña.",
    tag: "CULTURA Y COMUNIDAD"
  },
  {
    number: "03",
    icon: "⌂",
    title: "Ciudad y ciudadanía",
    text: "Un espacio para acercar información municipal y facilitar el acceso digital a los registros disponibles.",
    tag: "SERVICIO AL CIUDADANO"
  }
];

const festivities = [
  { name: "Inti Raymi", date: "24 DE JUNIO", text: "La Fiesta del Sol, una de las expresiones culturales más representativas del calendario cusqueño." },
  { name: "Corpus Christi", date: "FECHA MOVIBLE", text: "Manifestación religiosa y cultural que reúne imágenes, música, tradición y participación ciudadana." },
  { name: "Santurantikuy", date: "24 DE DICIEMBRE", text: "Feria tradicional de arte popular y artesanía que forma parte de la memoria festiva de la ciudad." }
];

export default function Home() {
  return (
    <main className="cusco-site">
      <div className="cusco-topline">
        <div className="cusco-container topline-inner">
          <span><i /> PLAZA REGOCIJO · CUSCO · PERÚ</span>
          <span>MUNICIPALIDAD PROVINCIAL DEL CUSCO</span>
        </div>
      </div>

      <header className="cusco-header">
        <div className="cusco-container header-inner">
          <Link href="/" className="cusco-brand">
            <span className="brand-seal"><img src="/escudo-cusco.png" alt="Escudo del Cusco" /></span>
            <span className="brand-copy"><small>MUNICIPALIDAD PROVINCIAL</small><strong>DEL CUSCO</strong></span>
          </Link>
          <nav className="cusco-nav" aria-label="Navegación principal">
            <Link href="/">INICIO</Link>
            <Link href="/consulta">CONSULTA</Link>
            <a href="#identidad">NUESTRA CIUDAD</a>
            <Link href="/centro-historico">CENTRO HISTÓRICO</Link>
            <a href="#contacto">CONTACTO</a>
          </nav>
          <Link className="header-cta" href="/consulta">IR A CONSULTAS <span>↗</span></Link>
        </div>
      </header>

      <section className="cusco-hero" id="inicio">
        <div className="hero-orbit orbit-a" /><div className="hero-orbit orbit-b" /><div className="hero-orbit orbit-c" />
        <div className="cusco-container hero-grid">
          <div className="hero-main-copy">
            <div className="hero-kicker"><span /> PORTAL DE SERVICIOS DIGITALES <span /></div>
            <p className="hero-overline">MUNICIPALIDAD PROVINCIAL DEL CUSCO</p>
            <h1>Una ciudad con historia.<br /><em>Un servicio para todos.</em></h1>
            <p className="hero-description">Accede a las consultas y registros disponibles en nuestra plataforma digital. Conoce también la historia, el patrimonio y las tradiciones que dan identidad al Cusco.</p>
            <div className="hero-actions">
              <Link href="/consulta" className="button-gold">REALIZAR CONSULTA <span>→</span></Link>
              <Link href="/centro-historico" className="button-outline">DESCUBRIR EL CUSCO</Link>
            </div>
            <div className="hero-meta"><span>INFORMACIÓN MUNICIPAL</span><b /> <span>ATENCIÓN DIGITAL</span><b /> <span>IDENTIDAD CUSQUEÑA</span></div>
          </div>
          <div className="hero-emblem-wrap">
            <div className="hero-emblem-card">
              <div className="emblem-topline"><span>CIUDAD HISTÓRICA</span><span>13°31′ S</span></div>
              <div className="emblem-main"><div className="emblem-halo"><img src="/escudo-cusco.png" alt="Escudo de Cusco" /></div><span className="emblem-star">✦</span></div>
              <p className="emblem-label">CUSCO</p>
              <p className="emblem-subtitle">HISTORIA · CULTURA · PATRIMONIO</p>
              <div className="emblem-rule" />
              <p className="emblem-foot">LEGADO QUE NOS UNE</p>
            </div>
            <div className="hero-side-note"><span>01 / 03</span><i /> UNA CIUDAD MILENARIA</div>
          </div>
        </div>
        <div className="hero-bottom-band"><div className="cusco-container"><span>HERENCIA ANDINA</span><b>✦</b><span>MEMORIA VIVA</span><b>✦</b><span>FUTURO COMPARTIDO</span></div></div>
      </section>

      <section className="welcome-section" id="identidad">
        <div className="cusco-container welcome-grid">
          <div>
            <p className="section-eyebrow">BIENVENIDOS AL CUSCO</p>
            <h2>La grandeza de nuestra ciudad vive en <em>su gente y su historia.</em></h2>
          </div>
          <div className="welcome-text">
            <p>El Cusco reúne un legado histórico y cultural construido a lo largo de generaciones. Su centro histórico, sus espacios patrimoniales y sus expresiones tradicionales forman parte de una identidad que merece conocerse, respetarse y conservarse.</p>
            <Link href="/centro-historico" className="text-link">CONOCE NUESTRA HISTORIA <span>→</span></Link>
          </div>
        </div>
      </section>

      <section className="highlights-section">
        <div className="cusco-container">
          <div className="section-heading-row"><div><p className="section-eyebrow">IDENTIDAD CUSQUEÑA</p><h2>Un legado que nos <em>representa</em></h2></div><span className="heading-mark">CUSCO · PERÚ</span></div>
          <div className="highlight-grid">
            {highlights.map((item) => <article className="highlight-card" key={item.number}><div className="highlight-top"><span>{item.number}</span><b>{item.icon}</b></div><p>{item.tag}</p><h3>{item.title}</h3><div className="highlight-line" /><p className="highlight-description">{item.text}</p></article>)}
          </div>
        </div>
      </section>

      <section className="festivity-section">
        <div className="festivity-pattern" />
        <div className="cusco-container festivity-inner">
          <div className="festivity-intro"><p className="section-eyebrow">COSTUMBRES Y CELEBRACIONES</p><h2>Tradiciones que mantienen <em>viva nuestra identidad.</em></h2><p>Las celebraciones del Cusco expresan la diversidad de sus comunidades, la continuidad de sus costumbres y el encuentro de distintas herencias culturales.</p><Link href="/centro-historico" className="button-light-outline">EXPLORAR CULTURA <span>→</span></Link></div>
          <div className="festivity-list">{festivities.map((item, index) => <article className="festivity-item" key={item.name}><span className="festivity-index">0{index + 1}</span><div><small>{item.date}</small><h3>{item.name}</h3><p>{item.text}</p></div><span className="festivity-arrow">↗</span></article>)}</div>
        </div>
      </section>

      <section className="digital-section" id="servicios">
        <div className="cusco-container digital-grid">
          <div className="digital-copy"><p className="section-eyebrow">PLATAFORMA INSTITUCIONAL</p><h2>Información municipal, <em>a un solo paso.</em></h2><p>Utiliza el servicio de consulta para revisar los registros disponibles. Elige la modalidad de búsqueda e ingresa el dato solicitado.</p><Link href="/consulta" className="button-burgundy">ACCEDER A CONSULTAS <span>→</span></Link></div>
          <div className="digital-panel"><div className="digital-panel-head"><span>01 — SERVICIO EN LÍNEA</span><span>⌕</span></div><div className="digital-search-symbol">⌕</div><h3>Consulta de registros</h3><p>Una experiencia sencilla, ordenada y adaptable a computadoras, tablets y celulares.</p><div className="digital-options"><span><b>01</b> Código de registro</span><span><b>02</b> DNI</span><span><b>03</b> Carné de extranjería</span><span><b>04</b> Licencia</span></div><Link href="/consulta">INICIAR CONSULTA <span>→</span></Link></div>
        </div>
      </section>

      <section className="closing-section">
        <div className="cusco-container closing-inner"><img src="/escudo-cusco.png" alt="Escudo de Cusco" /><p className="section-eyebrow">MUNICIPALIDAD PROVINCIAL DEL CUSCO</p><h2>Tradición que inspira.<br /><em>Servicio que acerca.</em></h2><Link href="/consulta" className="button-gold">REALIZAR UNA CONSULTA <span>→</span></Link></div>
      </section>

      <footer className="cusco-footer" id="contacto"><div className="cusco-container footer-main"><Link href="/" className="cusco-brand footer-brand"><span className="brand-seal"><img src="/escudo-cusco.png" alt="Escudo del Cusco" /></span><span className="brand-copy"><small>MUNICIPALIDAD PROVINCIAL</small><strong>DEL CUSCO</strong></span></Link><p>Portal de consultas y servicios digitales.<br />Información disponible en la plataforma.</p><div className="footer-links"><Link href="/consulta">Consultas</Link><Link href="/centro-historico">Centro Histórico</Link><Link href="/admin/login">Administración</Link></div></div><div className="cusco-container footer-bottom"><span>© {new Date().getFullYear()} · PORTAL INSTITUCIONAL</span><span>HISTORIA · IDENTIDAD · SERVICIO</span></div><div className="cusco-container" style={{paddingBottom:18,fontSize:9,color:"#8f8075"}}>Fotografía de Plaza de Armas: Angel Joaquín Olivera Zuniga / <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer" style={{textDecoration:"underline"}}>CC BY-SA 4.0</a> · <a href="https://commons.wikimedia.org/wiki/File:Plaza_de_armas_de_Cusco.jpg" target="_blank" rel="noreferrer" style={{textDecoration:"underline"}}>Wikimedia Commons</a>.</div></footer>

      <style jsx global>{`
        :root{--burgundy:#710e1b;--burgundy-dark:#430811;--gold:#c9a765;--gold-light:#ead7a5;--ink:#211b1a;--paper:#f6f2ed;--muted:#756b65}
        *{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:var(--paper);color:var(--ink);font-family:Arial,Helvetica,sans-serif}a{color:inherit;text-decoration:none}.cusco-site{overflow:hidden}.cusco-container{width:min(1180px,calc(100% - 48px));margin:0 auto}
        .cusco-topline{background:#f0e7df;border-bottom:1px solid #e5d8ca;color:#8b6a3c;font-size:9px;font-weight:800;letter-spacing:.2em}.topline-inner{height:34px;display:flex;align-items:center;justify-content:space-between}.topline-inner span:first-child{color:#8a1722}.topline-inner i{display:inline-block;width:5px;height:5px;background:var(--gold);border-radius:50%;margin-right:9px}
        .cusco-header{height:88px;background:#fff;border-bottom:1px solid #e9e1d9;position:relative;z-index:10}.header-inner{height:100%;display:flex;align-items:center;justify-content:space-between;gap:25px}.cusco-brand{display:flex;align-items:center;gap:13px;flex-shrink:0}.brand-seal{width:54px;height:54px;border:1px solid #d9c59a;border-radius:50%;display:grid;place-items:center;background:#fff}.brand-seal img{width:44px;height:44px;object-fit:contain}.brand-copy small,.brand-copy strong{display:block}.brand-copy small{font-size:9px;letter-spacing:.12em;color:#66524b}.brand-copy strong{font-family:Georgia,serif;font-size:20px;letter-spacing:.15em;color:var(--burgundy);margin-top:3px}.cusco-nav{display:flex;align-items:center;gap:25px}.cusco-nav a{font-size:9px;font-weight:900;letter-spacing:.16em;transition:color .2s}.cusco-nav a:hover{color:var(--burgundy)}.header-cta{border:1px solid #d9c59a;color:var(--burgundy);padding:13px 15px;font-size:9px;font-weight:900;letter-spacing:.12em;white-space:nowrap}.header-cta span{margin-left:12px;color:#b38a43}
        .cusco-hero{position:relative;color:white;background:linear-gradient(90deg,rgba(57,5,13,.96) 0%,rgba(91,10,22,.88) 49%,rgba(38,9,13,.66) 100%),url('https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Plaza_de_armas_de_Cusco.jpg/960px-Plaza_de_armas_de_Cusco.jpg') center 44%/cover no-repeat;min-height:650px;overflow:hidden}.cusco-hero:before{content:"";position:absolute;inset:0;opacity:.12;background-image:linear-gradient(45deg,transparent 48%,rgba(230,202,144,.18) 49%,transparent 50%),linear-gradient(-45deg,transparent 48%,rgba(230,202,144,.12) 49%,transparent 50%);background-size:62px 62px}.hero-orbit{position:absolute;border:1px solid rgba(218,183,119,.18);border-radius:50%;pointer-events:none}.orbit-a{width:580px;height:580px;right:-100px;top:-260px}.orbit-b{width:440px;height:440px;right:-30px;top:-190px}.orbit-c{width:300px;height:300px;right:40px;top:-120px}.hero-grid{position:relative;z-index:1;display:grid;grid-template-columns:1.25fr .75fr;align-items:center;gap:80px;padding:90px 0 86px;min-height:600px}.hero-kicker{display:flex;align-items:center;gap:12px;color:var(--gold-light);font-size:9px;font-weight:900;letter-spacing:.32em}.hero-kicker span{width:25px;height:1px;background:var(--gold)}.hero-overline{font-size:10px;letter-spacing:.25em;color:#e4c98c;margin:42px 0 15px}.hero-main-copy h1{font-family:Georgia,'Times New Roman',serif;font-weight:400;font-size:clamp(42px,5.6vw,76px);line-height:1.06;letter-spacing:-.04em;margin:0}.hero-main-copy h1 em,.welcome-grid h2 em,.section-heading-row h2 em,.festivity-intro h2 em,.digital-copy h2 em,.closing-inner h2 em{font-style:normal;color:var(--gold-light)}.hero-description{max-width:590px;color:rgba(255,255,255,.76);font-size:15px;line-height:1.9;margin:25px 0 30px}.hero-actions{display:flex;gap:13px;flex-wrap:wrap}.button-gold,.button-outline,.button-light-outline,.button-burgundy{display:inline-flex;align-items:center;justify-content:center;gap:25px;padding:16px 19px;font-size:9px;font-weight:900;letter-spacing:.16em;transition:transform .2s,background .2s}.button-gold{background:var(--gold);color:#2d1711}.button-gold:hover,.button-burgundy:hover{transform:translateY(-3px)}.button-outline{border:1px solid rgba(255,255,255,.5);color:white}.button-outline:hover,.button-light-outline:hover{background:rgba(255,255,255,.1)}.hero-meta{display:flex;align-items:center;gap:12px;margin-top:55px;color:rgba(255,255,255,.54);font-size:8px;letter-spacing:.16em}.hero-meta b{width:4px;height:4px;background:var(--gold);border-radius:50%}.hero-emblem-wrap{display:flex;flex-direction:column;align-items:center}.hero-emblem-card{width:min(100%,360px);min-height:390px;border:1px solid rgba(218,183,119,.45);padding:24px 28px;text-align:center;background:linear-gradient(145deg,rgba(255,255,255,.05),rgba(20,0,0,.13));box-shadow:0 25px 70px rgba(0,0,0,.18);position:relative}.emblem-topline{display:flex;justify-content:space-between;color:#dfc38a;font-size:8px;font-weight:800;letter-spacing:.18em}.emblem-main{height:190px;display:grid;place-items:center;position:relative}.emblem-halo{width:150px;height:150px;border:1px solid var(--gold);border-radius:50%;display:grid;place-items:center;box-shadow:0 0 0 10px rgba(201,167,101,.07),0 0 0 20px rgba(201,167,101,.04)}.emblem-halo img{width:116px;height:116px;object-fit:contain;filter:drop-shadow(0 4px 10px rgba(0,0,0,.2))}.emblem-star{position:absolute;right:35px;top:30px;color:var(--gold);font-size:22px}.emblem-label{font-family:Georgia,serif;font-size:42px;letter-spacing:.23em;color:#fff;margin:0 0 8px 9px}.emblem-subtitle{font-size:8px;letter-spacing:.2em;color:#dfc38a}.emblem-rule{height:1px;background:rgba(218,183,119,.45);margin:24px 0 17px}.emblem-foot{font-size:8px;letter-spacing:.26em;color:rgba(255,255,255,.65)}.hero-side-note{display:flex;align-items:center;gap:12px;margin-top:20px;color:#d6bd8e;font-size:8px;letter-spacing:.2em}.hero-side-note i{width:34px;height:1px;background:var(--gold)}.hero-bottom-band{position:absolute;bottom:0;left:0;right:0;border-top:1px solid rgba(255,255,255,.16);background:rgba(25,0,0,.16)}.hero-bottom-band .cusco-container{height:48px;display:flex;justify-content:center;align-items:center;gap:32px;color:#e0c58e;font-size:8px;font-weight:900;letter-spacing:.25em}.hero-bottom-band b{font-size:11px}
        .welcome-section{padding:100px 0;background:#f8f5f0}.welcome-grid{display:grid;grid-template-columns:1.05fr .95fr;gap:90px;align-items:center}.section-eyebrow{color:#9c793f;font-size:9px;font-weight:900;letter-spacing:.28em;margin:0 0 18px}.welcome-grid h2,.section-heading-row h2,.festivity-intro h2,.digital-copy h2{font-family:Georgia,serif;font-size:clamp(32px,4vw,48px);line-height:1.17;font-weight:400;margin:0;color:#2b1b19}.welcome-grid h2 em,.section-heading-row h2 em,.digital-copy h2 em{color:var(--burgundy)}.welcome-text p{color:#746b64;font-size:14px;line-height:2;margin:0 0 24px}.text-link{color:var(--burgundy);font-size:9px;font-weight:900;letter-spacing:.16em;border-bottom:1px solid #d7b97b;padding-bottom:9px}.text-link span{margin-left:14px;color:#b18a47}
        .highlights-section{background:#fff;padding:85px 0 100px}.section-heading-row{display:flex;justify-content:space-between;align-items:end;margin-bottom:36px}.section-heading-row h2{font-size:42px}.heading-mark{font-size:8px;letter-spacing:.2em;color:#9e896a;border-bottom:1px solid #d8c6a5;padding-bottom:9px}.highlight-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:17px}.highlight-card{padding:28px 27px 30px;border:1px solid #e9e1d7;background:#fcfaf7;min-height:270px;transition:transform .2s,box-shadow .2s}.highlight-card:hover{transform:translateY(-5px);box-shadow:0 18px 40px rgba(54,32,23,.08)}.highlight-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:32px}.highlight-top span{font-size:9px;letter-spacing:.2em;color:#aa8a55}.highlight-top b{width:42px;height:42px;border:1px solid #e4d6c0;display:grid;place-items:center;color:var(--burgundy);font-size:22px;font-weight:400}.highlight-card>p:first-of-type{font-size:8px;letter-spacing:.2em;font-weight:900;color:#a1804c}.highlight-card h3{font-family:Georgia,serif;font-size:24px;font-weight:400;margin:10px 0 15px;color:#2f1d1a}.highlight-line{width:38px;height:2px;background:var(--gold);margin-bottom:16px}.highlight-description{font-size:12px;line-height:1.8;color:#786f68;margin:0}
        .festivity-section{position:relative;background:#211b19;color:white;padding:95px 0;overflow:hidden}.festivity-pattern{position:absolute;width:560px;height:560px;border:1px solid rgba(201,167,101,.13);border-radius:50%;right:-150px;top:-240px;box-shadow:0 0 0 55px rgba(201,167,101,.025),0 0 0 110px rgba(201,167,101,.02)}.festivity-inner{position:relative;display:grid;grid-template-columns:.8fr 1.2fr;gap:100px}.festivity-intro h2{color:white;font-size:42px}.festivity-intro h2 em,.closing-inner h2 em{color:#d8b873}.festivity-intro>p:not(.section-eyebrow){color:rgba(255,255,255,.62);font-size:13px;line-height:1.9;margin:22px 0 28px}.button-light-outline{border:1px solid rgba(255,255,255,.38);color:#fff}.festivity-list{border-top:1px solid rgba(255,255,255,.18)}.festivity-item{display:grid;grid-template-columns:45px 1fr 20px;gap:20px;align-items:start;padding:23px 0;border-bottom:1px solid rgba(255,255,255,.18)}.festivity-index{color:#c8a464;font-size:10px;letter-spacing:.15em;padding-top:4px}.festivity-item small{color:#c9a765;font-size:8px;font-weight:900;letter-spacing:.2em}.festivity-item h3{font-family:Georgia,serif;font-size:25px;font-weight:400;margin:7px 0}.festivity-item p{color:rgba(255,255,255,.58);font-size:12px;line-height:1.7;margin:0;max-width:500px}.festivity-arrow{color:#d8b873;font-size:18px}
        .digital-section{padding:100px 0;background:#f5f0e9}.digital-grid{display:grid;grid-template-columns:1fr .9fr;gap:100px;align-items:center}.digital-copy h2{font-size:44px}.digital-copy>p:not(.section-eyebrow){font-size:14px;line-height:1.9;color:#746b64;max-width:470px;margin:23px 0 28px}.button-burgundy{background:var(--burgundy);color:white}.digital-panel{background:#fff;padding:30px 32px;border:1px solid #e6ddd2;box-shadow:0 18px 50px rgba(53,28,20,.07)}.digital-panel-head{display:flex;justify-content:space-between;color:#9c793f;font-size:8px;font-weight:900;letter-spacing:.2em}.digital-panel-head span:last-child{font-size:24px;color:var(--burgundy)}.digital-search-symbol{width:55px;height:55px;border:1px solid #eadfce;background:#f8f3ed;display:grid;place-items:center;color:var(--burgundy);font-size:30px;margin:28px 0 17px}.digital-panel h3{font-family:Georgia,serif;font-size:27px;font-weight:400;margin:0 0 10px}.digital-panel>p{color:#776e68;font-size:12px;line-height:1.8}.digital-options{display:grid;grid-template-columns:1fr 1fr;gap:0;margin:24px 0;border-top:1px solid #eee8e0}.digital-options span{padding:13px 4px;border-bottom:1px solid #eee8e0;font-size:10px;color:#655b54}.digital-options b{color:#a17d45;margin-right:8px}.digital-panel>a{display:flex;justify-content:space-between;color:var(--burgundy);font-size:9px;font-weight:900;letter-spacing:.16em;padding-top:6px}.digital-panel>a span{color:#b18a47}
        .closing-section{background:linear-gradient(120deg,#6f0d1a,#3c080f);color:white;text-align:center;padding:80px 0;position:relative;overflow:hidden}.closing-section:before,.closing-section:after{content:"";position:absolute;width:300px;height:300px;border:1px solid rgba(201,167,101,.17);border-radius:50%;top:-190px}.closing-section:before{left:8%}.closing-section:after{right:8%}.closing-inner{position:relative}.closing-inner img{width:72px;height:72px;object-fit:contain;margin-bottom:20px}.closing-inner .section-eyebrow{color:#e1c68d}.closing-inner h2{font-family:Georgia,serif;font-size:44px;font-weight:400;line-height:1.18;margin:0 0 26px}.cusco-footer{background:#171211;color:white;padding:42px 0 0}.footer-main{display:flex;align-items:center;justify-content:space-between;gap:30px;padding-bottom:35px}.footer-brand .brand-copy small{color:#b6a99d}.footer-brand .brand-copy strong{color:#e1c68d}.footer-main>p{font-size:11px;line-height:1.8;color:rgba(255,255,255,.48)}.footer-links{display:flex;gap:20px;flex-wrap:wrap}.footer-links a{font-size:9px;color:#d4c6b7}.footer-bottom{border-top:1px solid rgba(255,255,255,.13);height:48px;display:flex;align-items:center;justify-content:space-between;color:#aa9887;font-size:8px;letter-spacing:.18em}
        @media(max-width:980px){.cusco-nav{gap:13px}.cusco-nav a{font-size:8px}.header-cta{display:none}.hero-grid{gap:35px}.festivity-inner,.digital-grid{gap:55px}.welcome-grid{gap:50px}}
        @media(max-width:720px){.cusco-container{width:min(100% - 34px,560px)}.topline-inner{height:auto;min-height:34px;font-size:7px;letter-spacing:.12em;gap:10px}.topline-inner span:last-child{display:none}.cusco-header{height:auto;min-height:76px}.header-inner{min-height:76px;flex-wrap:wrap;padding:10px 0}.brand-seal{width:45px;height:45px}.brand-seal img{width:37px;height:37px}.brand-copy small{font-size:7px}.brand-copy strong{font-size:17px}.cusco-nav{width:100%;overflow:auto;padding:8px 0 11px;gap:20px}.cusco-nav a{white-space:nowrap;font-size:8px}.hero-grid{grid-template-columns:1fr;padding:65px 0 78px;gap:50px}.cusco-hero{min-height:unset}.hero-main-copy h1{font-size:clamp(40px,11vw,58px)}.hero-overline{margin-top:30px}.hero-description{font-size:13px}.hero-meta{flex-wrap:wrap;margin-top:35px;line-height:1.8}.hero-emblem-card{min-height:350px}.emblem-main{height:165px}.hero-bottom-band .cusco-container{height:auto;min-height:42px;gap:10px;font-size:6px;letter-spacing:.12em}.welcome-section,.highlights-section,.digital-section{padding:65px 0}.welcome-grid,.festivity-inner,.digital-grid{grid-template-columns:1fr;gap:35px}.welcome-grid h2,.section-heading-row h2,.festivity-intro h2,.digital-copy h2{font-size:34px}.section-heading-row{align-items:start;gap:15px;flex-direction:column}.heading-mark{display:none}.highlight-grid{grid-template-columns:1fr}.highlight-card{min-height:unset}.festivity-section{padding:68px 0}.festivity-item{gap:12px;grid-template-columns:30px 1fr 15px}.festivity-item h3{font-size:22px}.digital-panel{padding:24px 20px}.closing-inner h2{font-size:35px}.footer-main{align-items:flex-start;flex-direction:column}.footer-bottom{font-size:7px;letter-spacing:.08em;gap:12px}}
      `}</style>
    </main>
  );
}
