import type { APIRoute } from 'astro';
import { createLogger } from './logger.ts';
import path from 'path';
import { getNode } from '../../fakeDB.ts';

const PATH ="api/updateStream"

const LOGGER = createLogger(PATH)
const oM = (...args:any[] | any)=>{
    LOGGER.log(args)
}
const oE = (args:any[] | any)=>{
    LOGGER.error(args)
}

const filePath = path.join(process.cwd(), 'components', 'Node.txt');

function getNodeTemplate(node:any, lvl:number, opened:any){
    const html = `<div
            id="tree-node-${node.id}"
            x-init=""
            x-data="{
                opened:${opened?'true':'false'} === 'true',
                nodeid:'${node.id}',
                lvl:${lvl},
                hasChildren:${node.children.length} !== 0
            }"
        >
        <div
            class="grid grid-cols-3 border-b border-stroke dark:border-strokedark sm:grid-cols-6"
        >
            <div class="flex col-span-2" style="padding-left:${lvl*34+'px'}">
                <div
                    class="flex items-center justify-left font-medium text-black dark:text-white"
                    x-on:click="opened = !opened; opened && $nextTick(()=>$dispatch('on-open-branch',{opened,nodeid}))"
                >
                    <p x-show="hasChildren && opened" >-</p>
                    <p x-show="hasChildren && !opened">+</p>
                    <p x-show="!hasChildren" >:</p>
                    <p class="ml-2" >${node.name }</p>
                </div>
            </div>
            <div class="flex items-center justify-center p-2.5 xl:p-5">
                <p class="font-medium text-black dark:text-white">3.5K</p>
            </div>
            <div class="flex items-center justify-center p-2.5 xl:p-5">
                <p class="font-medium text-meta-3">$5,768</p>
            </div>
            <div class="hidden items-center justify-center p-2.5 sm:flex xl:p-5">
                <p class="font-medium text-black dark:text-white">590</p>
            </div>
            <div class="hidden items-center justify-center p-2.5 sm:flex xl:p-5">
                <p class="font-medium text-meta-3  hover:text-meta-5">edit</a>
            </div>
        </div>
        <template x-if="opened">
            <div  id="tree-node-children-${node.id}">
                <div
                    x-hx-stream="http://localhost:4321/api/updateStream?id=${node.id}&lvl=${lvl+1}"
                    x-hx-stream-trigger="opened"
                >
                </div>
            </div>
        </template>
        </div>
        \n\n`
    let cleanedString = html.replace(/(\r\n|\n|\r)/g, ' ');
    cleanedString += "\n\n"
    return cleanedString
}

export const GET: APIRoute = async ({ request }) => {
    const { readable, writable } = new TransformStream();
    const writer = writable.getWriter();
    const encoder = new TextEncoder();

    writer.closed.then(( )=>{
        oM("writer.closed - writer was closed")
    }).catch(( )=>{
        oE("writer.closed failed Promise")
    })

    request.signal.addEventListener('abort', () => {
        oE("ABORT")
        writer.close(); // Close the writer on abort
    });

    const url = new URL(request.url);

    // Get search parameters
    const params = url.searchParams;

    const lvl= parseInt(params.get('lvl') || "0");
    console.log("LEVEL",lvl)
    const id = params.get('id') || "root"
    // Function to send data every second
    const sendData =  async () => {
        const node = getNode(id)

        for (let i = 0; i < node.children.length-1; i++) {
            const html = getNodeTemplate(node.children[i],lvl,false)
            try {
                const message = "data:"+ html
                await writer.write(encoder.encode(message ))
            } catch(err){
                oE("ERROR !!! some error when writing!!!")
                oE(err)
                writer.close();
            }
        }
    };

    // Start sending data
    sendData();

    return new Response(readable, {
        headers: {
            'Content-Type': 'text/event-stream',
            'Cache-Control': 'no-cache',
            'Connection': 'keep-alive',
        },
    });


};

// Define the Props interface
interface Props {
    id:string;
    name: string;
    desc: string[];
    prices: [number];
    children: Props[]
}

// Function to generate a random string