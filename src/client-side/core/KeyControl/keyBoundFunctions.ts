import { FocusControlElement } from "~/components/core/FocusControl";
import { getPath } from "~/core/dataProcessingUtils/dpu_nodes";
import { IContext } from "~/types";

export const NodeTableTreeModuleName = "nodeTableTree";
export const NodeTableTreeContainerModuleName = "nodeTableTreeContainer";

export const keyBoundFunctions = {
  deleteNode (fc:FocusControlElement, context) {
    // @ts-ignore
    const nodePath:string = fc.Data["element"].path;
    const child = context.$cStore.data.nodes[nodePath];
    const idx = context.$cStore[NodeTableTreeModuleName].elements[child.path].children.indexOf(nodePath);
    context.$cStore[NodeTableTreeModuleName].elements[child.path].children.splice(idx, 1);
    delete context.$cStore[NodeTableTreeModuleName].elements[nodePath];
    const children = context.$cStore[NodeTableTreeModuleName].elements[child.path].children;
    context.$appCore.app["NodeExplorer"].TableTree.openBranch(child.path, true, children);
    // context.$api.requests.deleteNode(child)
    context.$appCore.undoHistory.add(
      (context, data = { node: child }) => {
        const path = getPath(data.node);
        context.$cStore[NodeTableTreeModuleName].modifyElement({ path });
        const children = context.$cStore[NodeTableTreeModuleName].elements[data.node.path].children;
        children.push(path);
        context.$appCore.app["NodeExplorer"].TableTree.openBranch({
          path: data.node.path,
          open: true,
          children,
          sort: true
        });
      // context.$api.requests.addChildNode(child)
      });
  },

  openTreeBranch (fc:FocusControlElement, context:IContext) {
    // @ts-ignore
    const Data = fc.Data;
    const moduleName = Data["moduleName"];
    let tableTree = null;
    if (moduleName === "nodeTableTree") {
      tableTree = context.$appCore.app["NodeExplorer"].TableTree;
    }
    tableTree.openBranch(Data["element"].path, !Data["element"].opened);
  }
};
