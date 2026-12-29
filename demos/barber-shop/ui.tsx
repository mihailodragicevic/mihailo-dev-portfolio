/** Delovi koji se ponavljaju na oba lica aplikacije. */
export const STRIPES = "repeating-linear-gradient(135deg, #ECEADF 0 10px, #B8352D 10px 20px, #ECEADF 20px 30px, #2B4A8B 30px 40px)";

/** Berberski stub koji se okreće. Kugla ide samo na stub u prvom kadru. */
export function Pole({ size = "small", className = "" }: { size?: "small" | "tall" | "big"; className?: string }) {
  return (
    <div aria-hidden="true" className={`bs-pole bs-pole-${size} ${className}`}>
      {size !== "tall" && <div className="bs-pole-ball" />}
      <div className="bs-pole-top" />
      <div className="bs-pole-tube"><div className="bs-pole-turn" /></div>
      <div className="bs-pole-foot" />
    </div>
  );
}

export function Back({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" className="bs-b bs-back" aria-label="Nazad" onClick={onClick}>
      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.5 4 6.5 10l6 6" /></svg>
    </button>
  );
}

export function ErrorLine({ text }: { text: string }) {
  return text ? <p role="alert" className="bs-in bs-error">{text}</p> : null;
}

/** Perforacija na karti sa terminom. */
export function Tear() {
  return <div aria-hidden="true" className="bs-tear" />;
}

export function Loading({ className }: { className: string }) {
  return (
    <div className={`${className} bs-loading`} role="status" aria-label="Učitavanje">
      <img src="/barber-shop/znak.svg" alt="" width="96" height="96" />
    </div>
  );
}
