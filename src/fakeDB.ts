import type { INode } from "./types"
import { generateRandomProducts } from "./utils"

const rootNode = generateRandomProducts(1)[0]

export interface IState{
    nodes:Record<string,INode>
}

console.log("!!! INIT FAKE DB!!!")
const root = {
    name:"Root",
    id:"root",
    desc:[],
    prices:[0],
    children: generateRandomProducts(2000),
}
const STATE:IState = {
    nodes:{root},
}
for (const child of root.children) {
    child.children = generateRandomProducts(Math.random()*20 - 10)

    for (let  c of child.children) {
        STATE.nodes[c.id] = c
    }

    STATE.nodes[child.id] = child

}

export function createRandomChildren(id:string,max:number){
    const children = generateRandomProducts(Math.random()*max - 1)
    for (let  c of  children) {
        STATE.nodes[c.id] = c
    }
    return children
}

export function getFakeDB(){
    return STATE
}

export function getNode(id:string){
    return STATE.nodes[id]
}