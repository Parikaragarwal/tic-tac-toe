import { useState } from "react";

export function useTurn(values=['X','O']){
    const [turn,setTurn] = useState(values[0]);
    const toggleTurn = ()=>{
        setTurn(prev=>prev===values[0]?values[1]:values[0]);
    }
    return {turn,toggleTurn};
}