// App.tsx

import { useState } from "react";
import { Grid } from "./components/Grid";

export default function App() {
  const [gameId, setGameId] = useState(0);

  return (
    <div
      className="
        min-h-screen
        bg-zinc-950
        text-white

        flex
        flex-col
        items-center
        justify-center

        px-6 py-10
      "
    >
      <div className="flex flex-col items-center gap-8">

        {/* Heading */}
        <div className="text-center space-y-2">
          <h1 className="text-6xl md:text-7xl font-black tracking-tight">
            Tic
            <span className="text-fuchsia-400">Tac</span>
            <span className="text-cyan-400">Toe</span>
          </h1>

          <p className="text-zinc-400 tracking-wide">
            Tiny squares causing disproportionate emotional damage.
          </p>
        </div>

        {/* Game */}
        <Grid key={gameId} />

        {/* Reset Button */}
        <button
          onClick={() => setGameId(prev => prev + 1)}
          className="
            px-8 py-3

            rounded-2xl

            bg-zinc-800
            hover:bg-zinc-700

            border border-zinc-700

            text-white
            font-semibold
            tracking-wide

            shadow-lg

            transition-all duration-200
            hover:scale-105
            active:scale-95
          "
        >
          Reset Game
        </button>
      </div>
    </div>
  );
}