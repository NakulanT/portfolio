// Small line icons that mark what kind of work a project is. Tag a project in data.js with
// `icons: ['eye', 'robot']`; hovering (or tapping) an icon shows its one-word label. All drawn on a 24px grid.
// one word each: shown as a tooltip on hover (or tap on phones) and read by screen readers
const LABEL = {
  ml: 'ML',
  eye: 'Vision',
  shield: 'Guardrails',
  lock: 'Identity',
  robot: 'Agents',
  web: 'Web',
  mobile: 'Mobile',
  lens: 'Research',
  chart: 'Analytics',
  cloud: 'AWS',
  terminal: 'DevTools',
  chat: 'Chat',
  cart: 'E-commerce',
  game: 'Game',
};

const SHAPE = {
  // an original "dead eye" style eye: pointed almond outline, solid iris with a highlight
  eye: (
    <>
      <path d="M2 12c2.6-4.1 6-6.2 10-6.2s7.4 2.1 10 6.2c-2.6 4.1-6 6.2-10 6.2S4.6 16.1 2 12z" />
      <circle className="f" cx="12" cy="12" r="3.6" />
      <circle className="h" cx="13.3" cy="10.7" r="1.1" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.3-7.5 9.5-4.3-1.2-7.5-4.9-7.5-9.5V6L12 3z" />
      <path d="M8.8 12.2l2.2 2.2 4.2-4.4" />
    </>
  ),
  lock: (
    <>
      <rect x="5" y="10.5" width="14" height="10" rx="2" />
      <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3M12 15.2v2" />
    </>
  ),
  robot: (
    <>
      <rect x="4.5" y="8" width="15" height="11" rx="3" />
      <path d="M12 8V5.2M10 16h4M2.8 12.2v2.6M21.2 12.2v2.6" />
      <circle className="f" cx="12" cy="4.2" r="1.2" />
      <circle className="f" cx="9.3" cy="12.6" r="1.3" />
      <circle className="f" cx="14.7" cy="12.6" r="1.3" />
    </>
  ),
  // a small neural network: 2 inputs, 3 hidden, 1 output
  ml: (
    <>
      <path className="thin" d="M4.5 8L12 4.5M4.5 8L12 12M4.5 16L12 12M4.5 16L12 19.5M12 4.5l7.5 7.5M12 12h7.5M12 19.5l7.5-7.5" />
      <circle className="f" cx="4.5" cy="8" r="1.9" />
      <circle className="f" cx="4.5" cy="16" r="1.9" />
      <circle className="f" cx="12" cy="4.5" r="1.9" />
      <circle className="f" cx="12" cy="12" r="1.9" />
      <circle className="f" cx="12" cy="19.5" r="1.9" />
      <circle className="f" cx="19.5" cy="12" r="1.9" />
    </>
  ),
  web: (
    <>
      <rect x="3" y="4.5" width="18" height="15" rx="2.5" />
      <path d="M3 9h18" />
      <circle className="f" cx="6.2" cy="6.8" r="0.9" />
      <circle className="f" cx="8.8" cy="6.8" r="0.9" />
    </>
  ),
  mobile: (
    <>
      <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
      <path d="M10.5 18.5h3" />
    </>
  ),
  lens: (
    <>
      <circle cx="10.5" cy="10.5" r="6" />
      <path d="M15 15l5.5 5.5" />
    </>
  ),
  chart: <path d="M4 4v16h16M7.5 15.5l3.5-4.5 3 2.5 5-6.5" />,
  cloud: <path d="M7.5 18.5h10a4 4 0 0 0 .4-7.98A6 6 0 0 0 6.3 11.4a3.6 3.6 0 0 0 1.2 7.1z" />,
  terminal: (
    <>
      <rect x="3" y="4.5" width="18" height="15" rx="2.5" />
      <path d="M7 9.5l3 2.5-3 2.5M12.5 15h4.5" />
    </>
  ),
  chat: <path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-8l-4.5 3.5V17H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" />,
  cart: (
    <>
      <path d="M2.5 4h2.6l2.3 10.5h10.4l2.2-7.5H6.2" />
      <circle className="f" cx="9.5" cy="19" r="1.5" />
      <circle className="f" cx="16.5" cy="19" r="1.5" />
    </>
  ),
  game: (
    <>
      <path d="M7 8h10a4.5 4.5 0 0 1 4.4 5.4l-.7 3.4a2.4 2.4 0 0 1-4.1 1.1L14.5 15.5h-5l-2.1 2.4a2.4 2.4 0 0 1-4.1-1.1l-.7-3.4A4.5 4.5 0 0 1 7 8z" />
      <path d="M7.5 10.5v3.5M5.75 12.25h3.5" />
      <circle className="f" cx="16" cy="11.2" r="1" />
      <circle className="f" cx="17.9" cy="13.2" r="1" />
    </>
  ),
};

export function Icons({ list }) {
  if (!list?.length) return null;
  return (
    <span className="icons">
      {list.map((k) => (
        // a tap shows the label instead of following the project link the icon sits in
        <span key={k} className="ico" data-label={LABEL[k]} role="img" aria-label={LABEL[k]}
          onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}>
          <svg viewBox="0 0 24 24" aria-hidden="true">{SHAPE[k]}</svg>
        </span>
      ))}
    </span>
  );
}
