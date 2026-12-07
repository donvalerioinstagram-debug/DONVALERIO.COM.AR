import React, { useEffect } from 'react';
import { Icon } from '../ui.jsx';
import { prodBySku } from '../router.js';

/* =========================================================
   NAVIDAD 2026 · "Regalos que trabajan"
   Sorteo B20 + Concurso "La panadería más navideña"
   URL: /navidad  (bases completas en /navidad#bases)
   ========================================================= */

const IG = 'donvalerioequipamientos';
const IG_URL = `https://www.instagram.com/${IG}/`;
const WA = (msg) => `https://wa.me/5493416650190?text=${encodeURIComponent(msg)}`;

/* Flyers de la campaña.
   Para sumar uno: copiar la imagen (JPG/PNG/WebP) a /public/assets/navidad/
   y agregar una línea acá, por ejemplo:
   { src: '/assets/navidad/flyer-sorteo.jpg', alt: 'Flyer del sorteo B20' },
   Si la lista está vacía, la sección no se muestra. */
const FLYERS = [];

const ORGANIZADOR = {
  razon: 'DON VALERIO EQUIPAMIENTOS SAS',
  cuit: '30-71712121-6',
  domicilio: 'Venezuela 1215 bis, Rosario, Santa Fe',
};

const VOUCHER_EQUIPOS = {
  Amasadoras: ['BHS-20-A', 'BHS-20-B', 'BHS-30-A', 'BHS-30-B', 'BHS-40-A', 'BHS-40-B', 'BHS-60-A', 'BHS-60-B', 'BHS-60-C', 'VSD-130D', 'VSD-260D'],
  Batidoras: ['B30-V', 'B40-V', 'B60-V'],
};

const FECHAS = [
  { d: '07/12', h: '12 h', t: 'Arrancan el sorteo y el concurso' },
  { d: '9 al 19/12', h: 'Cada 2 días', t: 'TOP 5 provisorio del concurso en historias' },
  { d: 'Dom 20/12', h: '18 h', t: 'Cierra la inscripción de comercios' },
  { d: 'Lun 21/12', h: '9 h', t: 'Cierran el sorteo y la votación' },
  { d: 'Lun 21/12', h: 'Por la mañana · en vivo', t: 'Sorteo de la B20 y anuncio del comercio ganador' },
];

const FAQS = [
  ['¿Tengo que tener una panadería para participar por la B20?', 'No. El sorteo es para cualquier persona mayor de 18 años con residencia en Argentina que cumpla los pasos en la publicación oficial.'],
  ['¿Dónde voto en el concurso?', `Entrá a @${IG}, abrí la destacada NAVIDAD 2026 y tocá el corazón en la historia de tu comercio favorito. Se vota hasta el lunes 21/12 a las 9 h.`],
  ['¿Votar me inscribe en el sorteo?', 'No. Son dos acciones independientes. Para participar por la B20 tenés que seguir los pasos de la publicación del sorteo.'],
  ['¿El comercio ganador se lleva la B20?', 'No. La B20 es del sorteo. El comercio ganador del concurso recibe un voucher de USD 650 para los equipos habilitados.'],
  ['¿Puedo comentar más de una vez en el sorteo?', 'Sí, con menciones a personas distintas y sin spam. Compartir en historias es opcional y no suma chances.'],
  ['¿Hay que pagar algo?', `No. Participar es gratis y nunca te vamos a pedir pagos ni datos bancarios. Sólo te contactamos desde @${IG}.`],
  ['¿Cómo recibo el premio?', 'Podés retirarlo sin cargo en nuestro local de Rosario o pedir el envío a cualquier punto del país, con el costo del envío a tu cargo.'],
];

function Equipo({ sku, go }) {
  const p = prodBySku(sku);
  if (!p) return <span className="nv-chip">{sku}</span>;
  return (
    <a className="nv-chip nv-chip--link" onClick={() => go('product', { sku })}>
      {sku}
    </a>
  );
}

function Pasos({ items }) {
  return (
    <ol className="nv-steps">
      {items.map(([t, d], i) => (
        <li key={i}>
          <span className="nv-step-n mono">{String(i + 1).padStart(2, '0')}</span>
          <div><b>{t}</b>{d && <p>{d}</p>}</div>
        </li>
      ))}
    </ol>
  );
}

function Bases() {
  return (
    <div className="nv-bases">
      <h3>1. Organizador</h3>
      <p>
        Las acciones «Sorteo Navidad B20» y «Concurso La panadería más navideña» (en adelante, las «Acciones»)
        son organizadas por {ORGANIZADOR.razon}, CUIT {ORGANIZADOR.cuit}, con domicilio en {ORGANIZADOR.domicilio}{' '}
        (en adelante, «Don Valerio»), y se realizan en la cuenta de Instagram @{IG}. Son dos acciones
        independientes, cada una con su propio premio y su propio ganador.
      </p>

      <h3>2. Participación gratuita</h3>
      <p>
        Participar es gratuito y no exige ninguna compra ni pago. Don Valerio nunca va a solicitar pagos, datos
        bancarios ni claves para participar o para entregar un premio.
      </p>

      <h3>3. Vigencia</h3>
      <p>
        Ambas Acciones comienzan el 07/12/2026 a las 12 h. El sorteo recibe participaciones hasta el 21/12/2026 a
        las 9 h. El concurso recibe inscripciones hasta el 20/12/2026 a las 18 h y la votación cierra el
        21/12/2026 a las 9 h. Todos los horarios corresponden a la hora oficial de Argentina.
      </p>

      <h3>4. Sorteo Navidad B20</h3>
      <p><b>Quiénes pueden participar.</b> Personas humanas mayores de 18 años con residencia en la República Argentina.</p>
      <p>
        <b>Cómo se participa.</b> (a) Seguir la cuenta @{IG}; (b) dar Me gusta a la publicación oficial del sorteo;
        (c) comentar en esa publicación qué elabora o le gustaría elaborar, mencionando a una persona real del
        rubro. Se pueden dejar varios comentarios siempre que cada uno mencione a una persona distinta. Cada
        comentario que cumpla los requisitos cuenta como una participación. Se descartan los comentarios
        repetidos, los que mencionen cuentas falsas o de marcas y los que se consideren spam. Compartir la
        publicación en historias es opcional y no suma participaciones.
      </p>
      <p>
        <b>Selección del ganador.</b> El 21/12/2026, después del cierre y durante la mañana, se elegirá al azar un ganador y un
        suplente entre la totalidad de los comentarios recibidos, mediante una herramienta de sorteo aleatorio
        y en una transmisión en vivo. Se verificará que el ganador cumpla todos los requisitos; si no los cumple,
        el premio pasa al suplente.
      </p>
      <p>
        <b>Premio.</b> Una (1) batidora planetaria Don Valerio modelo B20-V de 20 litros, nueva. El premio no se
        puede cambiar por dinero ni por otro producto, y es intransferible.
      </p>

      <h3>5. Concurso «La panadería más navideña»</h3>
      <p>
        <b>Quiénes pueden participar.</b> Panaderías y pastelerías con local en la República Argentina,
        representadas por una persona mayor de 18 años. Se admite una sola inscripción por comercio.
      </p>
      <p>
        <b>Cómo se participa.</b> (a) Subir una historia propia con una foto o un video original del local con su
        decoración navideña, etiquetando a @{IG}; (b) enviar por mensaje directo a @{IG} el nombre del comercio,
        la localidad, la foto o el video original y la autorización para republicarlo. Don Valerio revisa cada
        inscripción y puede rechazar las que no cumplan estas bases o usen material de terceros.
      </p>
      <p>
        <b>Votación.</b> Cada inscripción válida se republica en una historia oficial de @{IG} y se guarda en la
        destacada «NAVIDAD 2026». El público vota con Me gusta en esa historia, desde que se publica hasta el
        21/12/2026 a las 9 h. Las inscripciones que llegan antes tienen más tiempo para recibir votos. Durante el
        concurso se publicarán rankings provisorios (TOP 5).
      </p>
      <p>
        <b>Ganador.</b> Gana el comercio cuya historia oficial reúna la mayor cantidad de Me gusta válidos al
        cierre, según el conteo que Don Valerio registrará con capturas de pantalla con fecha y hora. En caso de
        empate, un jurado interno de Don Valerio elegirá al ganador según creatividad y espíritu navideño, y
        dejará constancia de la decisión. Se excluirán los votos comprados, automatizados o fraudulentos.
        Ante una sospecha, Don Valerio documentará la evidencia y dará al comercio la oportunidad de aclararlo
        antes de resolver.
      </p>
      <p>
        <b>Premio.</b> Un voucher de USD 650 (seiscientos cincuenta dólares estadounidenses) para la compra de
        una amasadora BHS-20A, BHS-20B, BHS-30A, BHS-30B, BHS-40A, BHS-40B, BHS-60A, BHS-60B, BHS-60C, VSD-130D o
        VSD-260D, o de una batidora B30-V, B40-V o B60-V. No aplica a otros equipos. El voucher se puede usar
        hasta el 31/01/2027 inclusive, en una sola compra. No se puede cambiar por dinero, no es transferible y
        no genera vuelto ni saldo a favor.
      </p>

      <h3>6. Anuncio, contacto y entrega</h3>
      <p>
        Los ganadores se anunciarán el 21/12/2026 en la cuenta @{IG}, después de verificar los resultados. Don
        Valerio sólo contactará a los ganadores por mensaje directo desde @{IG}. Cada ganador tiene 72 horas desde
        el contacto para responder y acreditar su identidad; si no lo hace, el premio del sorteo pasa al suplente
        y el del concurso, al comercio que haya quedado en segundo lugar.
      </p>
      <p>
        Los premios se retiran sin cargo en {ORGANIZADOR.domicilio}, en horario comercial y coordinando antes. Si el
        ganador prefiere recibirlos en otro lugar del país, el costo del envío queda a su cargo. Lo mismo vale para
        el equipo que se compre con el voucher.
      </p>

      <h3>7. Uso de imagen y datos personales</h3>
      <p>
        Los comercios inscriptos autorizan a Don Valerio a republicar el material enviado en su cuenta de Instagram
        durante el concurso. Los ganadores autorizan la difusión de su nombre de usuario y, si lo aceptan, de su
        imagen al recibir el premio, sin derecho a compensación. Los datos personales se usarán sólo para gestionar
        las Acciones y entregar los premios, conforme a la Ley 25.326 de Protección de Datos Personales.
      </p>

      <h3>8. Instagram</h3>
      <p>
        Estas Acciones no están patrocinadas, avaladas, administradas ni asociadas en modo alguno a Instagram ni a
        Meta. Los participantes liberan a Instagram y a Meta de toda responsabilidad.
      </p>

      <h3>9. Disposiciones generales</h3>
      <p>
        Participar implica aceptar estas bases. Don Valerio puede modificarlas o suspender las Acciones por causas
        de fuerza mayor, informándolo en @{IG}. Cualquier controversia se someterá a los tribunales ordinarios de
        la ciudad de Rosario, Santa Fe.
      </p>
    </div>
  );
}

function Navidad({ go }) {
  // Si se entra con /navidad#bases (link de la bio), bajar directo a las bases
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    const t = setTimeout(() => {
      const el = document.getElementById(id);
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - 90, behavior: 'smooth' });
    }, 150);
    return () => clearTimeout(t);
  }, []);

  const toBases = () => {
    const el = document.getElementById('bases');
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - 90, behavior: 'smooth' });
  };

  return (
    <div className="nv">
      {/* ---------- HERO ---------- */}
      <section className="nv-hero">
        <div className="container nv-hero-grid">
          <div>
            <div className="hero-eyebrow nv-eyebrow">Navidad 2026 · Instagram @{IG}</div>
            <h1>Regalos que <em>trabajan.</em></h1>
            <p className="nv-lede">
              Esta Navidad tenemos dos acciones y dos ganadores: el <b>sorteo de una batidora B20</b> entre
              nuestros seguidores y el concurso de <b>la panadería más navideña</b>, con un voucher de USD 650.
              Participar es gratis.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary btn-lg" href={IG_URL} target="_blank" rel="noopener noreferrer">Participar en Instagram</a>
              <button className="btn btn-outline btn-lg nv-outline" onClick={toBases}>Ver bases y condiciones</button>
            </div>
          </div>
          <div className="nv-hero-card">
            <div className="nv-hero-card-top"><span>Premio del sorteo</span><span className="nv-pill">Sorteo 21/12</span></div>
            <img src="/assets/products/B20-V.webp" alt="Batidora planetaria Don Valerio B20-V de 20 litros" />
            <div className="nv-hero-card-bottom">
              <div><strong>B20-V</strong><small>Batidora planetaria · 20 litros</small></div>
              <a className="nv-link" onClick={() => go('product', { sku: 'B20-V' })}>Ver ficha →</a>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- FLYERS ---------- */}
      {FLYERS.length > 0 && (
        <section className="section nv-flyers-sec">
          <div className="container">
            <div className="nv-flyers">
              {FLYERS.map((f, i) => <img key={i} src={f.src} alt={f.alt} loading="lazy" />)}
            </div>
          </div>
        </section>
      )}

      {/* ---------- CÓMO PARTICIPAR ---------- */}
      <section className="section">
        <div className="container">
          <div className="nv-head">
            <span className="nv-kicker">Cómo participar</span>
            <h2>Dos acciones, dos ganadores.</h2>
          </div>
          <div className="nv-two">
            <article className="nv-card">
              <span className="nv-tag">Acción 01 · Sorteo</span>
              <h3>Una B20 bajo el árbol</h3>
              <p className="nv-muted">Para cualquier persona mayor de 18 años que viva en Argentina. No hace falta tener un comercio.</p>
              <Pasos items={[
                ['Seguí a @' + IG, 'Valen seguidores nuevos y los que ya nos siguen.'],
                ['Dale Me gusta a la publicación del sorteo', null],
                ['Comentá qué elaborás o te gustaría elaborar', 'Y mencioná a una persona del rubro. Podés comentar otra vez mencionando a alguien distinto.'],
                ['Tenés tiempo hasta el lunes 21/12 a las 9 h', 'Esa misma mañana sorteamos en vivo.'],
              ]} />
            </article>
            <article className="nv-card nv-card--green">
              <span className="nv-tag nv-tag--green">Acción 02 · Concurso</span>
              <h3>La panadería más navideña</h3>
              <p className="nv-muted">Para panaderías y pastelerías con local en Argentina. Gana el comercio con más Me gusta.</p>
              <Pasos items={[
                ['Decorá tu local y subí una historia', `Con una foto o video original, etiquetando a @${IG}.`],
                ['Mandanos un mensaje directo', 'Con el nombre del comercio, la localidad, la foto o el video y tu permiso para republicarlo.'],
                ['Te sumamos a la destacada NAVIDAD 2026', 'Republicamos cada participación válida apenas llega.'],
                ['Se vota con el corazón hasta el lunes 21/12 a las 9 h', 'Inscripciones hasta el domingo 20/12 a las 18 h. Cuanto antes entres, más tiempo tenés para sumar votos.'],
              ]} />
            </article>
          </div>
          <div className="nv-note">
            Son acciones independientes: votar en el concurso no te inscribe en el sorteo. Los comercios también
            pueden participar por la B20 si cumplen los pasos del sorteo.
          </div>
        </div>
      </section>

      {/* ---------- VOUCHER ---------- */}
      <section className="section nv-surface">
        <div className="container nv-voucher">
          <div>
            <span className="nv-kicker">Premio del concurso</span>
            <h2>Voucher de <em>USD 650</em></h2>
            <p className="nv-muted">
              Para comprar uno de estos equipos hasta el 31/01/2027 inclusive. No aplica a otros equipos, no se
              cambia por dinero y no es transferible.
            </p>
          </div>
          <div className="nv-voucher-list">
            {Object.entries(VOUCHER_EQUIPOS).map(([grupo, skus]) => (
              <div key={grupo}>
                <div className="nv-voucher-g">{grupo}</div>
                <div className="nv-chips">{skus.map(s => <Equipo key={s} sku={s} go={go} />)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- FECHAS ---------- */}
      <section className="section">
        <div className="container">
          <div className="nv-head">
            <span className="nv-kicker">Fechas clave</span>
            <h2>Diciembre, paso a paso.</h2>
          </div>
          <div className="nv-dates">
            {FECHAS.map((f, i) => (
              <div key={i} className={`nv-date ${i === FECHAS.length - 1 ? 'nv-date--final' : ''}`}>
                <div className="nv-date-d mono">{f.d}</div>
                <div className="nv-date-h">{f.h}</div>
                <p>{f.t}</p>
              </div>
            ))}
          </div>
          <p className="nv-small">Horarios de Argentina.</p>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="section">
        <div className="container nv-faq-wrap">
          <div className="nv-head">
            <span className="nv-kicker">Preguntas frecuentes</span>
            <h2>Lo que más nos preguntan.</h2>
          </div>
          <div className="nv-faq">
            {FAQS.map(([q, a], i) => (
              <details key={i}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- BASES ---------- */}
      <section className="section nv-surface" id="bases">
        <div className="container nv-bases-wrap">
          <div className="nv-head">
            <span className="nv-kicker">Bases y condiciones</span>
            <h2>Navidad 2026 · Don Valerio</h2>
          </div>
          <Bases />
          <div className="nv-cta">
            <span>¿Tenés una duda?</span>
            <a className="btn btn-primary" href={WA('Hola, tengo una consulta sobre el sorteo / concurso de Navidad.')} target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" size={16} /> Escribinos por WhatsApp
            </a>
            <a className="btn btn-outline nv-outline" href={IG_URL} target="_blank" rel="noopener noreferrer">Instagram @{IG}</a>
          </div>
        </div>
      </section>
    </div>
  );
}

export { Navidad };
