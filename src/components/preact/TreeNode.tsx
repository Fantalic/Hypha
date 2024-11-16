import { useEffect, useState } from "preact/hooks";

interface INode{
    id:string
    name: string;
    desc: string[];
    prices: number[];
    children: INode[]
}

type Props = {
	node:INode
};

export default function TreeNode({node }:{node:INode }) {
    const [open, setOpen] = useState(false);
    const [selectedNode, setSelectedNode] = useState<INode>();


    // Effect that runs when 'open' changes
    useEffect(() => {
        // This is your callback function
        console.log(`Node ${node.name} is now ${open ? 'open' : 'closed'}`);
    }, [open]); // Runs every time 'open' changes


    function selectNode(selected){
        setSelectedNode(selected)
        const event =new CustomEvent("tree-on-select", {
            bubbles: true,
            detail: { selectedNode: selected },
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
            {
                open &&  (
                    <ul class="ml-8">
                        {node.children.map(child => <TreeNode node={child } />)}
                    </ul>
                )
            }
        </li>
    )
}
