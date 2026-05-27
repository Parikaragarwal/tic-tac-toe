export default function Box(props: {
  id: string | undefined;
  value: null | string;
  disable: boolean;
  handleClick: (arg0: any) => void;
}) {

  const isX = props.value === 'X';
  const isO = props.value === 'O';

  return (
    <button
      id={props.id}
      disabled={props.disable || props.value !== null}
      onClick={() => props.handleClick(props.id)}
      className="
        relative
        group

        w-28 h-28 md:w-32 md:h-32

        rounded-3xl
        border border-zinc-700/70

        bg-linear-to-br
        from-zinc-900
        via-zinc-950
        to-black

        backdrop-blur-xl

        shadow-[0_0_25px_rgba(255,255,255,0.04)]

        hover:scale-[1.04]
        hover:border-zinc-500
        hover:shadow-[0_0_40px_rgba(255,255,255,0.08)]

        active:scale-[0.98]

        transition-all duration-300

        disabled:cursor-not-allowed
        disabled:hover:scale-100
      "
    >

      {/* Inner Glow */}
      <div className="
        absolute inset-px
        rounded-3xl
        bg-linear-to-br
        from-white/3
        to-transparent
        pointer-events-none
      " />

      {/* Symbol */}
      <span
        className={`
          relative z-10
          text-5xl md:text-6xl
          font-black
          tracking-tight

          transition-all duration-300

          ${isX
            ? 'text-fuchsia-400 drop-shadow-[0_0_18px_rgba(217,70,239,0.8)]'
            : ''
          }

          ${isO
            ? 'text-cyan-400 drop-shadow-[0_0_18px_rgba(34,211,238,0.8)]'
            : ''
          }

          ${!props.value
            ? 'text-zinc-800 group-hover:text-zinc-700'
            : ''
          }
        `}
      >
        {props.value || '•'}
      </span>

    </button>
  );
}