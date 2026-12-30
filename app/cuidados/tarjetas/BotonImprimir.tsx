'use client';

export default function BotonImprimir() {
  return (
    <button type="button" className="t-btn t-btn-sol" onClick={() => window.print()}>
      Imprimir
    </button>
  );
}
