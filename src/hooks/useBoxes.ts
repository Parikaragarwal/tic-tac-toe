    import { useState } from "react";
    export function useBoxes(elements:any){
    const [boxes,setBoxes] = useState(elements.map((el:any)=>{
        return {
            id:String(el),
            value:null,
            pos:el
        }
    }
    ));

    const modifyBox = (id: string,value: any)=>setBoxes((prev:any)=>prev.map(
        (box:any)=>{
           return box.id===id?{...box,value}:box;
        })
    );
    const getBoxValue = (i:number,j:number)=>{
        const box = boxes.find((el:any)=>el.id===String([i,j]));
        return box.value;
    }

    return {boxes,modifyBox,getBoxValue};
}