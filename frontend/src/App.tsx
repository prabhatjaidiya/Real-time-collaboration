import { useEffect, useState } from 'react';
import { checkApiHealth } from './lib/api';

type ApiStatus = 'checking' | 'online' | 'offline';

function App() {
  const [apiStatus, setApiStatus] = useState<ApiStatus>('checking');

  useEffect(() => {
    let isActive = true;

    checkApiHealth()
      .then(() => {
        if (isActive) setApiStatus('online');
      })
      .catch(() => {
        if (isActive) setApiStatus('offline');
      });

    return () => {
      isActive = false;
    };
  }, []);

  const statusLabel = {
    checking: 'Checking backend API…',
    online: 'Backend API connected',
    offline: 'Backend API unavailable',
  }[apiStatus];

  const statusColor = {
    checking: 'bg-amber-300',
    online: 'bg-emerald-400',
    offline: 'bg-rose-400',
  }[apiStatus];

  return (
    <main className="flex min-h-screen min-w-[320px] flex-col items-center justify-center px-6 pt-12 pb-6 font-sans text-[#f4f6fb] antialiased [font-synthesis:none] [text-rendering:optimizeLegibility] [background:radial-gradient(ellipse_at_50%_42%,#1b2b46_0%,#101827_62%)]">
      <section className="w-[min(100%,560px)] text-center" aria-labelledby="welcome-title">
        <div className="mx-auto mb-9 grid size-12 place-items-center rounded-[15px] border border-[#536a96] bg-[#253653] text-2xl font-bold text-[#b9cdfa]" aria-hidden="true">
          C
        </div>
        <p className="text-[11px] font-bold tracking-[.2em] text-[#9fb4de]">
          YOUR TEAM, IN SYNC
        </p>
        <h1 id="welcome-title" className="my-4 text-[clamp(36px,7vw,58px)] leading-[1.05] tracking-[-.045em]">
          Make space for good work.
        </h1>
        <p className="mx-auto max-w-[410px] text-[17px] leading-[1.65] text-[#b1bdd0]">
          A shared place to think, plan, and build together in real time.
        </p>
        <button
          className="mt-8 rounded-[10px] border-0 bg-[#89aaf4] px-5 py-[13px] font-[650] text-[#111a2a] disabled:cursor-not-allowed disabled:opacity-[.78]"
          type="button"
          disabled
        >
          Create your first workspace
        </button>
        <p className="mt-[14px] text-xs text-[#7f8da4]">
          Workspace tools are coming soon.
        </p>
      </section>
      <footer className="mt-[72px] flex flex-col items-center gap-3 text-xs text-[#68778f]">
        <p className="flex items-center gap-2" role="status" aria-live="polite">
          <span className={`size-2 rounded-full ${statusColor}`} aria-hidden="true" />
          {statusLabel}
        </p>
        <p>Simple collaboration starts here.</p>
      </footer>
    </main>
  );
}

export default App;