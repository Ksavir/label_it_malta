'use client';

import { useCollageParallax } from '@/hooks/useCollageParallax';
import Button from '@/components/ui/Button';
import Reveal from '@/components/motion/Reveal';
import ArrowRight from '@/components/illustrations/ArrowRight';
import BackpackSticker from '@/components/illustrations/BackpackSticker';
import BottleSticker from '@/components/illustrations/BottleSticker';
import ShirtSticker from '@/components/illustrations/ShirtSticker';
import LunchboxSticker from '@/components/illustrations/LunchboxSticker';
import Marquee from '@/components/layout/Marquee';

const MARQUEE_ITEMS = [
  '★ Waterproof', '✦ Dishwasher safe', '★ Iron-on', '✦ School ready',
  '★ Nursery tested', '✦ Camp approved', '★ Made in Malta', '✦ Personalised',
];

const STICKERS = [
  { id: 'backpack', className: 'sticker--backpack', rot: '-7deg', d: '0s',   caption: '01 — Backpack',  Art: BackpackSticker },
  { id: 'bottle',   className: 'sticker--bottle',   rot: '5deg',   d: '0.4s', caption: '02 — Bottle',    Art: BottleSticker },
  { id: 'shirt',    className: 'sticker--shirt',    rot: '-3deg',  d: '0.8s', caption: '03 — T-shirt',   Art: ShirtSticker },
  { id: 'lunch',    className: 'sticker--lunch',    rot: '8deg',   d: '1.2s', caption: '04 — Lunchbox',  Art: LunchboxSticker },
];

const NAMES = [
  { className: 'float-name--a', d: '1.5s', text: <>Hi, I&apos;m <b>Noah</b> ★</> },
  { className: 'float-name--b', d: '2.1s', text: <>★ <b>Emma</b></> },
  { className: 'float-name--c', d: '1.8s', text: <>This belongs to <b>Zoe</b></> },
];

const TRUST = [
  'Dishwasher safe',
  'Iron-on for clothes',
  'Island-wide delivery',
];

/**
 * CoverHero — the magazine "cover story" section.
 * - Server-rendered: most of the markup
 * - Client-only: the parallax wrapper (.cover-collage) via useCollageParallax
 */
export default function CoverHero() {
  const collageRef = useCollageParallax();

  return (
    <section className="cover" aria-labelledby="coverTitle">
      <div className="container cover-grid">
        <Reveal className="cover-meta">
          <span className="kicker">Cover story · Page 01</span>
          <p className="cover-dek">
            A field guide to the labels that survive a Maltese school year — bottles,
            uniforms, lunchboxes and the small disasters in between.
          </p>
        </Reveal>

        <h1 id="coverTitle" className="display reveal">
          Name it.<br />
          <span className="display-em">Stick it.</span><br />
          <span className="display-em display-em--alt">Done.</span>
        </h1>

        <Reveal className="cover-ctas">
          <Button as="a" href="#try" variant="primary" size="lg">
            Start designing
            <ArrowRight size={20} />
          </Button>
          <Button as="a" href="#shop" variant="ghost" size="lg">See the packs</Button>
        </Reveal>

        <ul className="cover-trust reveal" role="list">
          {TRUST.map((t) => (
            <li key={t}>
              <span className="tick" aria-hidden="true">✓</span>
              {t}
            </li>
          ))}
        </ul>

        {/* Cover collage — parallax wrapper */}
        <div ref={collageRef} className="cover-collage" aria-hidden="true">
          <div className="collage-blob collage-blob--1" />
          <div className="collage-blob collage-blob--2" />
          <div className="collage-blob collage-blob--3" />

          {STICKERS.map(({ id, className, rot, d, caption, Art }) => (
            <figure
              key={id}
              className={`sticker ${className}`}
              style={{ '--rot': rot, '--d': d }}
            >
              <div className="sticker-shadow" />
              <Art />
              <span className="sticker-caption">{caption}</span>
            </figure>
          ))}

          {NAMES.map(({ className, d, text }, i) => (
            <span key={i} className={`float-name ${className}`} style={{ '--d': d }}>
              <span className="float-name__inner">{text}</span>
            </span>
          ))}

          <span className="spark s1">✦</span>
          <span className="spark s2">✧</span>
          <span className="spark s3">✦</span>
          <span className="spark s4">✧</span>
        </div>
      </div>

      <Marquee items={MARQUEE_ITEMS} />
    </section>
  );
}
