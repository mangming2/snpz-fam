"use client";

import { useState } from "react";

type Film = { id: string; title: string; event: string; channel: string };

const pad = (n: number) => String(n).padStart(2, "0");

/** 메인 플레이어 1개 + 목록. 누르기 전엔 썸네일만 — 유튜브 iframe은 재생할 때 붙임 */
export default function Films({ films }: { films: Film[] }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const f = films[active];

  const pick = (i: number) => {
    setActive(i);
    setPlaying(true);
  };

  return (
    <div className="films">
      <div className="films__screen">
        {playing ? (
          <iframe
            key={f.id}
            src={`https://www.youtube-nocookie.com/embed/${f.id}?autoplay=1&rel=0&modestbranding=1`}
            title={f.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          <button type="button" className="films__poster" onClick={() => setPlaying(true)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`https://i.ytimg.com/vi/${f.id}/hqdefault.jpg`} alt="" loading="lazy" />
            <span className="films__corner films__corner--tl" />
            <span className="films__corner films__corner--tr" />
            <span className="films__corner films__corner--bl" />
            <span className="films__corner films__corner--br" />
            <span className="films__rec">
              <i /> REC — {pad(active + 1)}
            </span>
            <span className="films__cta">▶ Play full battle</span>
          </button>
        )}
      </div>
      <div className="films__now">
        <span>{f.event}</span>
        <strong>{f.title}</strong>
        <a href={`https://www.youtube.com/watch?v=${f.id}`} target="_blank" rel="noreferrer">
          YouTube · {f.channel} ↗
        </a>
      </div>
      <ol className="films__list">
        {films.map((x, i) => (
          <li key={x.id}>
            <button
              type="button"
              onClick={() => pick(i)}
              aria-current={i === active ? "true" : undefined}
            >
              <span>{pad(i + 1)}</span>
              <span>
                <strong>{x.title}</strong>
                <em>{x.event}</em>
              </span>
              <span aria-hidden>{i === active && playing ? "●" : "▶"}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
