"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="wrap page">
      <h1>No pudimos cargar esta página.</h1>
      <button className="btn" onClick={reset}>
        Volver a intentar
      </button>
    </div>
  );
}
