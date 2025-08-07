import { Rocket } from 'lucide-react';

export function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-zinc-900 text-blue-400">
      <div className="flex items-center gap-4">
        {/* <Rocket className="h-12 w-12 text-blue-400" /> */}
        <h1 className="text-4xl font-bold">React Pro Starter</h1>
      </div>
      <p className="mt-2 text-lg text-zinc-400 font-mono">Siddhant Rohela | 0V3RL0RD</p>
    </main>
  );
}