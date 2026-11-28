import { useState } from 'react';
import type { VocabularyItem } from '../types/content';
import type { VerbExamples } from '../lib/irregularExamples';
import './verb-card.css';

const hl = (s: string) => s.split('*').map((p, k) => (k % 2 ? <b key={k}>{p}</b> : p));
const labels = ['V1', 'V2', 'V3'];

export function VerbCard({ item, examples }: { item: VocabularyItem; examples: VerbExamples }) {
  const [flipped, setFlipped] = useState(false);
  const toggle = () => setFlipped(f => !f);
  return (
    <div
      className={`flip${flipped ? ' is-flipped' : ''}`}
      role="button"
      tabIndex={0}
      aria-pressed={flipped}
      aria-label={`${item.term}. Нажмите, чтобы ${flipped ? 'вернуться к формам' : 'увидеть примеры'}`}
      onClick={toggle}
      onKeyDown={e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggle();
        }
      }}
    >
      <div className="flip-inner">
        <article className="word flip-face flip-front" aria-hidden={flipped}>
          <div><h3>{item.term}</h3><p>{item.translation}</p></div>
          <div><small>Нажмите, чтобы увидеть примеры</small></div>
          <div className="tags">{item.tags.map(t => <span key={t}>{t}</span>)}</div>
        </article>
        <article className="word flip-face flip-back" aria-hidden={!flipped}>
          {examples.map((e, k) => (
            <p key={k}><span className="form-label">{labels[k]}</span>{hl(e)}</p>
          ))}
        </article>
      </div>
    </div>
  );
}
