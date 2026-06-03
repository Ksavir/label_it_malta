'use client';

import { useConfigurator } from '@/hooks/useConfigurator';
import { useAddToCart } from '@/hooks/useAddToCart';
import { SWATCHES, ICON_KEYS, ICONS } from '@/lib/icons';
import Reveal from '@/components/motion/Reveal';
import SectionHead from '@/components/ui/SectionHead';
import Button from '@/components/ui/Button';
import CartIcon from '@/components/illustrations/CartIcon';
import CheckIcon from '@/components/illustrations/CheckIcon';

/**
 * Configurator (a.k.a. "Try it") — interactive sticker preview.
 *
 * Performance notes:
 *  - State is centralised in useConfigurator, which exposes a `bounceKey`
 *    we use to retrigger the keyframe animation on every change. This is
 *    cheaper than removing/re-adding a class (no DOM thrash).
 *  - The icon SVG is set via `dangerouslySetInnerHTML` because it is a
 *    trusted constant from `lib/icons.js`. We never accept user-supplied
 *    HTML.
 */
export default function Configurator() {
  const { name, swatch, iconSvg, isBouncing, previewRef, handlers } = useConfigurator();
  const cart = useAddToCart();

  return (
    <section className="try section" id="try">
      <div className="container">
        <SectionHead
          kicker="№ 04 — Try it"
          title={
            <>
              <span>Build a label,</span>
              <em>right now.</em>
            </>
          }
        >
          <p className="section-dek">Type a name, pick a colour and an icon. Your little label is ready before the kettle boils.</p>
        </SectionHead>

        <Reveal className="studio">
          <div className="studio-stage">
            <div className="stage-bg" />

            <div
              ref={previewRef}
              className={`sticker-preview${isBouncing ? ' bounce' : ''}`}
              style={{
                '--c':  swatch.c,
                '--c2': swatch.c2,
                '--tx': swatch.tx,
              }}
              onAnimationEnd={handlers.onBounceEnd}
            >
              <span className="sticker-preview__deco" aria-hidden="true">
                <svg viewBox="0 0 60 60" width="60" height="60">
                  <circle cx="30" cy="30" r="28" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="2 5" opacity=".6" />
                </svg>
              </span>
              <span className="sticker-preview__icon" aria-hidden="true" dangerouslySetInnerHTML={{ __html: iconSvg }} />
              <span className="sticker-preview__name">{name}</span>
              <span className="sticker-preview__foot">★ Label it · Malta</span>
              <span className="sticker-preview__peel" aria-hidden="true" />
            </div>

            <span className="orbit o1">✦</span>
            <span className="orbit o2">✧</span>
            <span className="orbit o3">✦</span>
          </div>

          <div className="studio-form">
            <div className="field">
              <label htmlFor="cfgName">Child&apos;s name</label>
              <input
                id="cfgName"
                type="text"
                maxLength={12}
                defaultValue="Luca"
                autoComplete="off"
                onInput={handlers.onNameInput}
              />
            </div>

            <div className="field">
              <p className="field-label">Colour</p>
              <div className="swatches" role="radiogroup" aria-label="Pick a colour">
                {SWATCHES.map((s) => (
                  <button
                    key={s.key}
                    type="button"
                    className={`swatch${s.key === swatch.key ? ' is-active' : ''}`}
                    style={{ background: s.c }}
                    aria-label={s.label}
                    aria-checked={s.key === swatch.key}
                    role="radio"
                    onClick={() => handlers.onSwatchPick(s)}
                  />
                ))}
              </div>
            </div>

            <div className="field">
              <p className="field-label">Icon</p>
              <div className="icons" role="radiogroup" aria-label="Pick an icon">
                {ICON_KEYS.map((key) => (
                  <button
                    key={key}
                    type="button"
                    className={`icon-btn${key === handlers.iconKey ? ' is-active' : ''}`}
                    aria-label={key}
                    aria-checked={key === handlers.iconKey}
                    role="radio"
                    onClick={() => handlers.onIconPick(key)}
                    dangerouslySetInnerHTML={{ __html: ICONS[key] }}
                  />
                ))}
              </div>
            </div>

            <Button
              as="button"
              variant="primary"
              size="lg"
              block
              onClick={cart.onClick}
              type="button"
            >
              {cart.added ? (
                <>✓ Added to cart<CheckIcon size={20} /></>
              ) : (
                <>{cart.label}<CartIcon size={20} /></>
              )}
            </Button>
            <p className="micro">Demo preview · no real checkout yet.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
