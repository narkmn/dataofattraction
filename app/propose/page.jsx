'use client';

import { useState, useRef } from 'react';
import styles from './propose.module.css';

const PETAL_CHARS = ['❀', '✿', '♥'];
const SLOTS = ['Morning coffee', 'Afternoon walk', 'Dinner', 'Late night stars'];

// ⚠️ Replace with the real recipient's email address
const RECIPIENT_EMAIL = 'your.email@example.com';

export default function ProposePage() {
  const [screen, setScreen] = useState('ask'); // 'ask' | 'calendar' | 'sent'
  const [noPos, setNoPos] = useState(null); // {left, top} in px, relative to row
  const [yesScale, setYesScale] = useState(1);
  const [date, setDate] = useState('');
  const [name, setName] = useState('');
  const [slot, setSlot] = useState(null);

  const rowRef = useRef(null);
  const noBtnRef = useRef(null);

  const petals = useRef(
    Array.from({ length: 14 }, () => ({
      char: PETAL_CHARS[Math.floor(Math.random() * PETAL_CHARS.length)],
      left: Math.random() * 100,
      duration: 8 + Math.random() * 10,
      delay: Math.random() * 10,
      size: 12 + Math.random() * 14,
    }))
  ).current;

  function dodge() {
    const row = rowRef.current;
    const btn = noBtnRef.current;
    if (!row || !btn) return;
    const rowRect = row.getBoundingClientRect();
    const btnRect = btn.getBoundingClientRect();
    const maxX = Math.max(rowRect.width - btnRect.width - 4, 0);
    const newX = Math.random() * maxX;
    const newY = (Math.random() - 0.5) * 30;
    setNoPos({
      left: newX,
      top: row.offsetHeight / 2 - btnRect.height / 2 + newY,
    });
    setYesScale((s) => Math.min(s + 0.06, 1.5));
  }

  const ready = Boolean(date && slot && name.trim());

  function sendInvite() {
    const subject = `${name} said yes 💌`;
    const body = `${name} would love to see you.\n\nDate: ${date}\nTime: ${slot}\n\nCan't wait.`;
    const mailto = `mailto:${RECIPIENT_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    setScreen('sent');
  }

  return (
    <div className={styles.body}>
      {petals.map((p, i) => (
        <div
          key={i}
          className={styles.petal}
          style={{
            left: `${p.left}vw`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            fontSize: `${p.size}px`,
          }}
        >
          {p.char}
        </div>
      ))}

      <div className={styles.stage}>
        <div className={styles.card}>
          {screen === 'ask' && (
            <>
              <div className={styles.eyebrow}>A small question</div>
              <h1 className={styles.h1}>
                Would you like to go on a date
                <br />
                with <span className={styles.name}>me</span>?
              </h1>
              <div className={styles.buttons} ref={rowRef}>
                <button
                  className={styles.yesBtn}
                  style={{ transform: `scale(${yesScale})` }}
                  onClick={() => setScreen('calendar')}
                >
                  Yes, I'd love to
                </button>
                <button
                  ref={noBtnRef}
                  className={styles.noBtn}
                  style={
                    noPos
                      ? { position: 'absolute', left: noPos.left, top: noPos.top }
                      : undefined
                  }
                  onMouseEnter={dodge}
                  onTouchStart={dodge}
                  onClick={dodge}
                >
                  No
                </button>
              </div>
              <div className={styles.hint}>go on, give it a try</div>
            </>
          )}

          {screen === 'calendar' && (
            <>
              <div className={styles.eyebrow}>Wonderful</div>
              <h1 className={styles.h1}>When shall we meet?</h1>

              <div className={styles.field}>
                <label htmlFor="date-input">Pick a day</label>
                <input
                  id="date-input"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </div>

              <div className={styles.field}>
                <label>Pick a time</label>
                <div className={styles.slotGrid}>
                  {SLOTS.map((s) => (
                    <div
                      key={s}
                      className={`${styles.slot} ${slot === s ? styles.slotSelected : ''}`}
                      onClick={() => setSlot(s)}
                    >
                      {s}
                    </div>
                  ))}
                </div>
              </div>

              <div className={styles.field}>
                <label htmlFor="name-input">Your name</label>
                <input
                  id="name-input"
                  type="text"
                  placeholder="So I know who's coming"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <button className={styles.sendBtn} disabled={!ready} onClick={sendInvite}>
                Send it to me
              </button>
              <div className={styles.backLink} onClick={() => setScreen('ask')}>
                ← go back
              </div>
            </>
          )}

          {screen === 'sent' && (
            <>
              <div className={styles.heart}>♥</div>
              <div className={styles.eyebrow}>Sealed with a kiss</div>
              <h1 className={styles.h1}>
                It's on the calendar.
                <br />
                I can't wait.
              </h1>
              <div className={styles.hint}>
                Check your mail app — a draft is waiting to be sent.
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
