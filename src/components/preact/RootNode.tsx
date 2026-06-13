import { useEffect, useState } from "preact/hooks";

interface INode{
    id:string
    name: string;
    desc: string[];
    prices: number[];
    children: INode[]
}

type IRootNode = {
	node:INode,
};

interface IEmitData {
    [key: string]: IEmitData
}
type ITreeNode = {
    node:INode,
    emitOpened: (state:IEmitData)=>void
    state :IEmitData
}
// requestAnimationFrame(() => {

const STATE:Record<string,IEmitData> = {}

function TreeNode({node, emitOpened,state  }:ITreeNode) {
    const [open, setOpen] = useState(false);
    const [selectedNode, setSelectedNode] = useState<INode>();
    const [childrenState, setChildrenState] = useState<IEmitData>(()=> state || {});


    useEffect(() => {
        STATE[node.id] = childrenState
    },[])

    useEffect(() => {
        if(open){
            emitOpened(childrenState)
        }else{
            emitOpened({})
        }
        // This is your callback function
    }, [open]); // Runs every time 'open' changes

    useEffect(( )=>{
        STATE[node.id] = childrenState
        emitOpened(childrenState)
    },[childrenState])


    function selectNode(selected){
        setSelectedNode(selected)
        const event =new CustomEvent("tree-on-select", {
            bubbles: true,
            detail: {
                selectedNode: selected,
            },
          });
        document.dispatchEvent(event)
    }

    return (
        <li id={"tree-node-"+node.id}>
            <div class="flex">
                <p class="hover:bg-blue-200" onClick={()=>setOpen(!open)}>
                    { open ? "<->" : " <+> "}
                </p>
                <p class="pl-2 hover:bg-blue-200 hover:text -200" onClick={()=>selectNode(node)}> {node.name} </p>
            </div>
            { JSON.stringify(STATE[node.id]) }
            {
                open &&  (
                    <ul class="ml-8">
                        {node.children.map(child => (
                            <TreeNode
                                node={child}
                                emitOpened={ (state) => setChildrenState({...childrenState, [child.id]:state})}
                                state={STATE[child.id]}
                            />
                        ))}
                    </ul>
                )
            }
        </li>
    )
}

export default function RootNode(props: IRootNode) {
    function emitOpened(data:IEmitData){
        console.log("ROOT")
        console.log("node opened: ",  data )
        console.log(STATE)
    }

    return (
        <TreeNode node={props.node} emitOpened={emitOpened}/>
    )
}