import { generateRandomProducts } from "../../pages/api/getProducts";
import { signal } from "@preact/signals";

// Create a signal that can be subscribed to:
const open = signal(false);

interface INode{
    name: string;
    desc: string[];
    prices: number[];
    children: INode[]
}

type Props = {
	node:INode
};

export default function TreeNode({node}:{node:INode}){
    return (
        <li>
            <div class="flex">
                <p class="hover:bg-blue-200" onClick={()=>open.value = !open.value}>
                    { open.value ? "-" : " <+> "}
                </p>
                <p class="pl-2 hover:bg-blue-200 hover:text -200"> {node.name} </p>
            </div>
            {
                open.value &&  (
                    <ul class="ml-8">
                        {node.children.map(child => <TreeNode node={child } />)}
                    </ul>
                )
            }
        </li>
    )
}

// export default function Tree({node}: Props) {
//     const children = generateRandomProducts(10) as INode[]
// 	return (
//         <>
//             TREE VIEW
//             <ul>
//                 {children.map(child => <TreeNode node={child} />)}
//             </ul>
//         </>
// 	);
// }