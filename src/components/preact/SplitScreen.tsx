import type { ComponentChildren } from "preact";
import { useEffect, useState } from "preact/hooks";

const OPENTAG = "[[SLOT]]"
const CLOSETAG = "[[/SLOT]]"

function getSlots(children: ComponentChildren) {
    let html:string = (children as Record<string,any>)?.props?.value as string || " 1"
    if(!html) return []

    const slots:string[][] = []

    function getSlot(part:string){
        let cIdx = part.length
        let oIdx = 0
        const openings:number[] =[]

        let STOPCOUNT = 20

        oIdx = part.indexOf(OPENTAG, oIdx) - 1
        cIdx = part.indexOf(CLOSETAG, oIdx + OPENTAG.length)
        while(true){
            if(STOPCOUNT-- < 0) break
            if( oIdx < 0  && openings.length == 0 ) break;
            if (oIdx > -1){
                openings.push(oIdx)
                if(!slots[openings.length - 1]) slots.push([])
                oIdx = part.indexOf(OPENTAG, openings[openings.length - 1] + OPENTAG.length) - 1
            }
            if(oIdx < 0 || oIdx > cIdx) {
                // no more opening between
                const openingIdx = openings.pop() || 0 // new one not added yet...
                const closeIdx = cIdx < 0 ? part.length : cIdx
                const slot = part.substring( openingIdx + OPENTAG.length + 1, closeIdx)

                slots[openings.length].push(slot)

                if(openings.length == 0 && oIdx < 0 ) break;
                cIdx = part.indexOf(CLOSETAG, cIdx + OPENTAG.length)
            }
        }
    }

    getSlot(html)
    console.log(slots)
    return slots[0]
}

export default function SplitScreen({ children,  xl=30 }: { children: ComponentChildren, xl:any }) {
    const [leftWidth, setLeftWidth] = useState(""); // Initial width of the left panel
    const [rightWidth, setRightWidth] = useState(""); // Initial width of the right panel
    const [isResizing, setIsResizing] = useState(false);
    const [startPosX, setStartPosX] = useState(0);
    const [slots, setSlots] = useState([""])

    useEffect(()=>{
        console.log("load SPLITS")
        const slots = getSlots(children)
        console.log(xl)
        setLeft(xl)
        setSlots(slots)
    },[])


    function setLeft(newLeftWidth:number){
        setLeftWidth(`${newLeftWidth}%`);
        setRightWidth(`${100 - newLeftWidth}%`);
    }
    function resize(event:any) {
        if (!isResizing) return;
        const newLeftWidth = ((event.clientX - startPosX) / window.innerWidth) * 100;
        setLeft(newLeftWidth)
    }

    function startResizing(event) {
        setIsResizing(true);
        setStartPosX(event.clientX)
    }

    return (
        <div
            name="split-screen"
            class="h-full w-full flex overflow-hidden"
            onMouseLeave={()=>setIsResizing(false)}
            onClick={()=>setIsResizing(false)}
        >
            <div
                style={ {width: leftWidth} }
                class="
                    bg-gradient-to-r
                    from-blue-500
                    to-indigo-600
                    text-white
                    flex flex-col
                "
                onMouseMove={(event)=> isResizing && resize(event)}
                dangerouslySetInnerHTML={{ __html: slots[0]}}
            />

            <div
                class="w-1 cursor-col-resize bg-gray-300"
                onMouseDown={startResizing}
                onMouseUp={()=>setIsResizing(false)}
            >
            </div>
            <div
                onMouseMove={(event)=> isResizing && resize(event)}
                style={ {width: rightWidth} }
                class="bg-gradient-to-l from-green-500 to-teal-600 text-white  flex flex-col items-start"
                dangerouslySetInnerHTML={{ __html: slots[1]}}
            />
        </div>
    )

};