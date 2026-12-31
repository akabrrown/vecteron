export default function Brand() {
  return <a className="brand" href="/" aria-label="Vecteron home">
    <svg viewBox="0 0 64 42" aria-hidden="true">
      <path className="brand-mark-primary" fill="#081532" d="M2 2h17l15 26-8 14Z" />
      <path className="brand-mark-accent" fill="#007a48" d="M40 2h22L36 42H17Z" />
      <path d="m9 7 14 26M13 7l14 24" stroke="#fff" strokeWidth=".7" />
    </svg>
    <span className="brand-wordmark">
      <strong>VECTERON</strong>
      <span>ENGINEERING POSSIBILITIES</span>
    </span>
  </a>
}
