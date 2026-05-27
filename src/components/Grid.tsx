/* eslint-disable react-hooks/set-state-in-effect */
import Box from "./Box";
import { useEffect, useState } from "react";
import { useBoxes } from "../hooks/useBoxes";
import { useTurn } from "../hooks/useTurn";
const elements = [
  [0,0],
  [0,1],
  [0,2],
  [1,0],
  [1,1],
  [1,2],
  [2,0],
  [2,1],
  [2,2],
];


export function Grid(){

    const {boxes,modifyBox,getBoxValue:gbv} = useBoxes(elements);
    const {turn,toggleTurn} = useTurn(['X','O']);
    const [clickedCount,setClickedCount] = useState(0);
    const [gameOver,setGameOver] = useState(false);
    const [gameOverState,setGameOverState] = useState('');
    const [lastModified,setLastModified] =useState('');


    const handleClick = (id: string)=>{
        setClickedCount(prev=>prev+1);
        modifyBox(id,turn);
        setLastModified(id);
    };

    function checkWin([i,j] : number[]){
        const ip= [0,1,2].filter(el=>el!==i);
        const jp= [0,1,2].filter(el=>el!==j);

        const val= gbv(i,j)!==null?gbv(i,j):String(Date.now());

        if(val==gbv(i,jp[0]) && val===gbv(i,jp[1])){
            return true;
        }
        if(val==gbv(ip[0],j) && val===gbv(ip[1],j)){
            return true;
        }
        if( !(i===1 && j===1) && (i+j)%2==0 && val===gbv(1,1) && val===gbv(((i+2)%4),((j+2)%4))){
            return true;
        }
        if((i===1 && j===1) && ( (val===gbv(0,0) && val===gbv(2,2)) || (val===gbv(0,2) && val===gbv(2,0)) ))
        {
            return true;
        }

        return false;

    }

    useEffect(()=>{
        const id = lastModified;
        if(id===''){
            return;
        }
        const pos = id.split(',').map(e=>Number(e));
        if(checkWin(pos)){
            setGameOver(true);
            setGameOverState(`Winner is ${turn}`);
            return;
        }
        if(clickedCount===9){
            setGameOver(true);
            setGameOverState('Draw');
            return;
        }
        toggleTurn();
    // eslint-disable-next-line react-hooks/exhaustive-deps
    },[lastModified]);


 // Grid.tsx

return (
  <div className="relative">

    {/* Background Glow */}
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="w-[28rem] h-[28rem] bg-fuchsia-500/10 blur-3xl rounded-full absolute" />
      <div className="w-[28rem] h-[28rem] bg-cyan-500/10 blur-3xl rounded-full absolute" />
    </div>

    {/* Main Board */}
    <div
      className="
        relative

        grid grid-cols-3 gap-4

        p-6

        rounded-[2rem]

        border border-zinc-800

        bg-zinc-900/70
        backdrop-blur-xl

        shadow-[0_0_40px_rgba(255,255,255,0.04)]
      "
    >
      {boxes.map((box: any) => (
        <Box
          key={box.id}
          id={box.id}
          value={box.value}
          handleClick={handleClick}
          disable={gameOver}
        />
      ))}
    </div>

    {/* Turn Indicator */}
    {!gameOver && (
      <div className="mt-6 flex justify-center">
        <div
          className="
            px-5 py-2

            rounded-full

            border border-zinc-800

            bg-zinc-900/80

            text-zinc-300
            text-sm
            tracking-wide
          "
        >
          Current Turn :
          <span
            className={`
              ml-2 font-bold
              ${turn === 'X'
                ? 'text-fuchsia-400'
                : 'text-cyan-400'
              }
            `}
          >
            {turn}
          </span>
        </div>
      </div>
    )}

    {/* Game Result */}
    {gameOver && (
      <div className="mt-6 flex justify-center">
        <div
          className="
            px-6 py-4

            rounded-2xl

            border border-zinc-800

            bg-zinc-900/80
            backdrop-blur-xl

            shadow-xl
          "
        >
          <p className="text-2xl font-bold text-center">
            {gameOverState}
          </p>

          <p className="text-zinc-400 text-sm text-center mt-1">
            The grid has spoken.
          </p>
        </div>
      </div>
    )}
  </div>
);
}
