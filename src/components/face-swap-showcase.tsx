'use client';

import { useEffect, useRef, useState } from 'react';
import { Sparkles } from './icons';
import type { Locale } from '@/lib/localization';

const examplesByLocale = {
  en: [
  { id: 'mirror', label: 'Mirror portrait', scene: 'A mirror selfie beside a sunlit window', note: 'Same scene. A new you.' },
  { id: 'paris', label: 'A day in Paris', scene: 'A portrait beside the Eiffel Tower', note: 'Your face. A different story.' },
  { id: 'city', label: 'City afternoons', scene: 'An outdoor café beneath a historic tower', note: 'Make the moment your own.' },
  ],
  ja: [
    { id: 'paris', label: 'パリ', scene: 'エッフェル塔の前で撮った人物写真', note: '顔の向きに注目' },
    { id: 'city', label: 'カフェ', scene: 'カフェのテラスでの一枚', note: '笑顔を見比べる' },
    { id: 'mirror', label: '鏡越し', scene: '窓辺の鏡に映った自撮り', note: '目元の違いに注目' },
  ],
  'pt-BR': [
    { id: 'mirror', label: 'No espelho', scene: 'Selfie no espelho perto de uma janela', note: 'Compare o olhar.' },
    { id: 'paris', label: 'Em Paris', scene: 'Retrato em frente à Torre Eiffel', note: 'Observe o perfil.' },
    { id: 'city', label: 'No café', scene: 'Retrato em um café ao ar livre', note: 'Veja o sorriso.' },
  ],
} satisfies Record<Locale, { id: string; label: string; scene: string; note: string }[]>;

export function FaceSwapShowcase({ locale = 'en' }: { locale?: Locale }) {
  const ja = locale === 'ja';
  const pt = locale === 'pt-BR';
  const examples = examplesByLocale[locale];
  const [selected, setSelected] = useState(pt ? 1 : 0);
  const [position, setPosition] = useState(50);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);
  const [loaded, setLoaded] = useState<string[]>([]);
  const root = useRef<HTMLDivElement>(null);
  const phase = useRef(0);
  const example = examples[selected];
  const ready = loaded.includes(`${example.id}-target`) && loaded.includes(`${example.id}-result`);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const preferenceChanged = () => { setPlaying(false); setPosition(50); phase.current = 0; };
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    if (root.current) observer.observe(root.current);
    motion.addEventListener('change', preferenceChanged);
    return () => { observer.disconnect(); motion.removeEventListener('change', preferenceChanged); };
  }, []);

  useEffect(() => {
    if (!playing || !visible || !ready) return;
    let frame = 0;
    let previous = 0;
    const animate = (now: number) => {
      if (!document.hidden) {
        if (previous) phase.current += Math.min(now - previous, 50);
        const time = phase.current % 10000;
        // Hold both ends so visitors can actually study the original and result.
        const progress = time < 3500 ? 1 : time < 5500 ? 1 - (time - 3500) / 2000 : time < 7000 ? 0 : (time - 7000) / 3000;
        setPosition((0.5 - Math.cos(progress * Math.PI) / 2) * 100);
      }
      previous = now;
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [playing, visible, ready, selected]);

  function choose(index: number) { setSelected(index); phase.current = 0; setPlaying(false); setPosition(50); }
  function imageLoaded(key: string) { setLoaded(current => current.includes(key) ? current : [...current, key]); }

  return <div className="swap-showcase" ref={root} role="group" aria-label={ja ? 'AI顔交換の作例' : pt ? 'Exemplos de troca de rosto com IA' : 'AI photo face swap examples'}>
    <div className="showcase-stage">
      <div className="showcase-source"><div className="showcase-source-photo"><img src={example.id === 'mirror' ? '/images/examples/mirror-source.webp' : '/images/examples/source.webp'} width="320" height="400" alt={ja ? '顔の参照に使った自撮り' : pt ? 'Selfie usada como referência para o rosto' : 'Source selfie used for this face swap example'} /></div><div className="showcase-source-caption"><span>{ja ? '顔写真' : pt ? 'Sua selfie' : 'Your selfie'}</span></div></div>
      <div className="showcase-comparison">
        <div className="showcase-photo-stack">
          <img key={`${example.id}-target`} className="showcase-photo" src={`/images/examples/${example.id}-target.webp`} width="900" height="1125" alt={ja || pt ? example.scene : `Target photo: ${example.scene}`} style={{objectPosition: example.id === 'mirror' ? '50% 85%' : undefined}} fetchPriority={selected === 0 ? 'high' : 'auto'} onLoad={() => imageLoaded(`${example.id}-target`)} />
          <img key={`${example.id}-result`} className="showcase-photo showcase-result" src={`/images/examples/${example.id}-result.webp`} width="900" height="1125" alt={ja ? `${example.scene}（顔交換後）` : pt ? `${example.scene} após a troca de rosto` : `AI face swap result: the source person's face in ${example.scene.toLowerCase()}`} style={{objectPosition: example.id === 'mirror' ? '50% 85%' : undefined, clipPath: `inset(0 ${100 - position}% 0 0)`}} onLoad={() => imageLoaded(`${example.id}-result`)} />
          <div className="showcase-photo-labels" aria-hidden="true"><span style={{opacity: position > 20 ? 1 : 0}}>{ja ? '交換後' : pt ? 'RESULTADO' : 'YOUR RESULT'}</span><span style={{opacity: position < 80 ? 1 : 0}}>{ja ? '元の写真' : 'ORIGINAL'}</span></div>
          <div className="showcase-divider" style={{left: `${position}%`, opacity: position > 1 && position < 99 ? 1 : 0}} aria-hidden="true"><span>‹ ›</span></div>
          <input className="showcase-scrubber" type="range" min="0" max="100" value={Math.round(position)} aria-label={ja ? '元の写真と比較する' : pt ? 'Comparar a foto original com a montagem' : 'Compare target photo and face swap result'} aria-valuetext={ja ? `交換後の画像を${Math.round(position)}%表示` : pt ? `${Math.round(position)}% do resultado visível` : `${Math.round(position)} percent result revealed`} onPointerDown={() => setPlaying(false)} onKeyDown={() => setPlaying(false)} onChange={event => { setPlaying(false); setPosition(Number(event.target.value)); }} />
        </div>
        <div className="showcase-result-caption"><div><Sparkles size={16}/><span>{example.note}</span></div><span className="showcase-scene-name">{example.label}</span></div>
      </div>
    </div>
    <div className="showcase-controls">
      <p>{ja ? 'スライドして比較' : pt ? 'Arraste para comparar' : 'Slide to see the difference'}</p>
      <button type="button" onClick={() => { phase.current = 0; setPlaying(value => !value); }}
        aria-label={ja ? (playing ? '比較を停止' : '比較を再生') : pt ? (playing ? 'Pausar comparação' : 'Reproduzir comparação') : (playing ? 'Pause face swap animation' : 'Play face swap animation')}>
        <span aria-hidden="true">{playing ? 'Ⅱ' : '▷'}</span>{ja ? (playing ? '停止' : '再生') : pt ? (playing ? 'Pausar' : 'Reproduzir') : (playing ? 'Pause' : 'Play')}
      </button>
    </div>
    <div className="showcase-scenes" role="group" aria-label={ja ? '作例を選択' : pt ? 'Escolha uma foto de exemplo' : 'Choose an example scene'}>{examples.map((item, index) => <button type="button" key={item.id} className={index === selected ? 'is-selected' : ''} aria-label={item.label} aria-pressed={index === selected} onClick={() => choose(index)}><img src={`/images/examples/${item.id}-thumb.webp`} width="40" height="44" alt="" loading="lazy" /><span>{item.label}</span></button>)}</div>
    <p className="showcase-disclosure">{ja ? '仕上がりは使用する写真によって異なります。' : pt ? 'O resultado varia conforme as fotos escolhidas.' : 'Example face swaps · Results vary with your photos.'}</p>
  </div>;
}
