import { useState } from 'react';
import { AlertCircle, LoaderCircle } from 'lucide-react';

export function App() {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <main className="app-frame">
      {!loaded && !failed && (
        <div className="loading" role="status">
          <LoaderCircle className="spin" size={22} />
          <span>Menyiapkan Sekurindo OS…</span>
        </div>
      )}
      {failed && (
        <div className="error" role="alert">
          <AlertCircle size={22} />
          <div>
            <strong>Prototipe tidak dapat dimuat.</strong>
            <p>Pastikan file <code>public/app.html</code> tersedia.</p>
          </div>
        </div>
      )}
      <iframe
        title="Sekurindo OS Offline Demo"
        src="/app.html"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={loaded ? 'prototype visible' : 'prototype'}
      />
    </main>
  );
}
