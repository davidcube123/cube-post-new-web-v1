"use client";
import { useState, useRef, useEffect } from "react";
import { spaceImages, spaceZones, spacesById } from "@/lib/spaces";
import { useLanguage } from "@/lib/i18n";

const wrap = (n: number, length: number) => ((n % length) + length) % length;
export default function Spaces() {
  const { t, language } = useLanguage(); const es = language === "es";
  const [zone, setZone] = useState(0); const [position, setPosition] = useState(0);
  const [turn, setTurn] = useState(0); const [zoom, setZoom] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null); const opener = useRef<HTMLElement | null>(null);
  const drag = useRef<number | null>(null); const didDrag = useRef(false);
  const group = spaceZones[zone]; const photo = spacesById[group.photos[position]];
  const title = es ? group.es : group.en;
  useEffect(() => { if (zoom) { dialog.current?.showModal(); document.body.style.overflow = "hidden"; } return () => { document.body.style.overflow = ""; }; }, [zoom]);
  const close = () => { dialog.current?.close(); setZoom(false); opener.current?.focus(); };
  const move = (step: number) => { setZone(z => wrap(z + step, spaceZones.length)); setPosition(0); setTurn(v => v + step); };
  const select = (i: number) => { if(i === zone) return; let step = i - zone; const total = spaceZones.length; if (step > total / 2) step -= total; if (step < -total / 2) step += total; move(step); };
  const photoLabel = (index: number) => `${es ? "Fotografía" : "Photograph"} ${index + 1} · ${title}`;
  return <section className="editorial-page immersive-spaces spaces-editorial-v2">
    <div className="spaces-intro"><div><h1>{t.spaces.title}</h1><span className="spaces-rgb" aria-hidden="true"/></div><p>{es ? "Un recorrido por las instalaciones de postproducción de Cube Post en Barcelona." : "Explore Cube Post’s post-production facilities in Barcelona."}</p></div>
    <div className="spaces-main-grid">
      <div className="spaces-photo-column">
        <div className="space-scene">
          <button className="space-hero-photo" aria-label={`${es ? "Ampliar" : "Enlarge"} ${photoLabel(position)}`} onClick={e => { opener.current = e.currentTarget; setZoom(true); }}>
            <img key={photo.id} src={photo.hero || photo.src} alt={photoLabel(position)} className={photo.rotation ? "turned-room" : photo.portrait ? "portrait-room" : ""} fetchPriority="high"/>
            <span className="spaces-expand" aria-hidden="true">+</span>
          </button>
          <div className="space-scene-caption" aria-live="polite"><span className="spaces-photo-kicker">{String(zone+1).padStart(2,"0")} · CUBE POST</span><h2>{title}</h2></div>
        </div>
        <div className="spaces-film-row"><div className="room-contact-strip" aria-label={es ? "Fotografías del espacio" : "Space photographs"}>{group.photos.map((id, i) => <button key={id} aria-label={`${es ? "Ver" : "View"} ${photoLabel(i)}`} aria-pressed={i === position} onClick={() => setPosition(i)}><img src={spacesById[id].thumb} alt=""/></button>)}</div>
          <div className="spaces-photo-nav"><span aria-live="polite">{String(position+1).padStart(2,"0")} / {String(group.photos.length).padStart(2,"0")}</span><button disabled={position === 0} aria-label={es ? "Fotografía anterior" : "Previous photograph"} onClick={() => setPosition(p => p - 1)}>←</button><button disabled={position === group.photos.length - 1} aria-label={es ? "Fotografía siguiente" : "Next photograph"} onClick={() => setPosition(p => p + 1)}>→</button></div>
        </div>
      </div>
      <aside className="spaces-visible-index" aria-label={es ? "Explorar las instalaciones" : "Explore the facilities"}><p>{es ? "Explora las instalaciones" : "Explore the facilities"}</p>
        {spaceZones.map((z, i) => <button key={z.id} className="spaces-index-row" aria-pressed={zone === i} onClick={() => select(i)}><img src={spacesById[z.photos[0]].thumb} alt=""/><span><small>{String(i + 1).padStart(2, "0")} / {z.photos.length} {es ? "fotos" : "photos"}</small><strong>{es ? z.es : z.en}</strong></span><span className="spaces-index-arrow" aria-hidden="true">→</span></button>)}
      </aside>
    </div>
    <div className="spaces-optional-cube"><div className="spaces-cube-copy"><h3>{es ? "Descubre Cube a tu ritmo" : "Discover Cube at your own pace"}</h3><p>{es ? "Recorrido visual interactivo" : "Interactive visual tour"} · {spaceImages.length} {es ? "fotografías" : "photographs"}</p><p id="cube-instructions">{es ? "Gira el cubo para cambiar de espacio." : "Rotate the cube to change spaces."}</p></div><div className="spaces-mini-navigator">
      <button className="navigator-stage" aria-label={es ? "Girar cubo: espacio siguiente" : "Rotate cube: next space"} aria-describedby="cube-instructions" onClick={() => { if (!didDrag.current) move(1); didDrag.current = false; }} onKeyDown={e => { if(e.key === "ArrowRight" || e.key === "ArrowLeft") {e.preventDefault(); move(e.key === "ArrowRight" ? 1 : -1);} }} onPointerDown={e => {drag.current = e.clientX; didDrag.current = false; e.currentTarget.setPointerCapture(e.pointerId);}} onPointerUp={e => { if(drag.current !== null) {const distance=e.clientX-drag.current; if(Math.abs(distance)>30){didDrag.current=true;move(distance<0?1:-1);}}drag.current=null; }} onPointerCancel={() => {drag.current = null; didDrag.current = true;}}>
      <span className="navigator-shadow" aria-hidden="true"/><span className="navigator-cube" style={{transform:`rotateX(-16deg) rotateY(${-28-turn*90}deg)`}} aria-hidden="true">
      {[0,1,2,3].map(face => {const offset=wrap(face-wrap(turn,4),4);const z=spaceZones[wrap(zone+offset,spaceZones.length)];return <span key={face} className="navigator-face" style={{transform:`rotateY(${face*90}deg) translateZ(var(--nav-half))`}}><img draggable={false} src={offset===0?photo.thumb:spacesById[z.photos[0]].thumb} alt=""/></span>;})}<span className="navigator-lid"/><span className="navigator-base"/></span></button>
      <div className="cube-step-controls"><button aria-label={es ? "Espacio anterior" : "Previous space"} onClick={() => move(-1)}>←</button><button aria-label={es ? "Espacio siguiente" : "Next space"} onClick={() => move(1)}>→</button></div>
    </div></div>
    <dialog ref={dialog} className="space-dialog immersive-space-dialog" aria-label={photoLabel(position)} onCancel={e => {e.preventDefault();close();}} onClick={e => {if(e.target === e.currentTarget) close();}}>{zoom && <><button autoFocus className="dialog-close" onClick={close}>{es ? "Cerrar" : "Close"} ×</button><img src={photo.src} alt={photoLabel(position)} className={photo.rotation ? "turned-room" : ""}/></>}</dialog>
  </section>;
}
