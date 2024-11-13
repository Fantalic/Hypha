import { BASE_URL } from "~/constants/appCoreConsts";
import {
  emptyValueValidation,
  execEnvironmentValidation,
  execLanguagesValidation, IAPIDomains,
  infoValidation, nodeValidation, tripleByPathValidation, valueValidation
} from "~/core/api/apiRequestValidation";
import { INode, isNode, IValueContainer } from "~/core/api/types/responses";
import { LinkType } from "~/core/api/types/apiTypes";
import { AssembliesTriple, URLParam } from "~/constants/server";

export const apiRequestParams = {
  // exec functions =========================
  // ========================================
  execLanguages () {
    return {
      name: "getLanguages",
      logCaption: "get languages",
      HTTPMethod: "get",
      url: BASE_URL + "/exec.languages",
      params: {},
      validation: execLanguagesValidation
    };
  },

  execEnvironment () {
    return {
      name: "execEnvironment",
      logCaption: "init app...",
      HTTPMethod: "get",
      url: BASE_URL + "/exec.environment",
      params: {},
      validation: execEnvironmentValidation
    };
  },

  loginBasicAuth (auth: string) {
    return {
      name: "loginBasicAuth",
      logCaption: "login",
      HTTPMethod: "get",
      url: BASE_URL + "/auth",
      params: { auth },
      validation: res => res
    };
  },
  // ===========================================
  // login functions ===========================
  // ===========================================
  loginNone (userName) {
    return {
      name: "loginNone",
      logCaption: "login",
      HTTPMethod: "get",
      url: BASE_URL + "/auth/?UserName=" + userName,
      params: {},
      validation: res => (res.data) ? res.data.result : false
    };
  },
  // ===========================================
  // get functions =============================
  // ===========================================
  getInfo () {
    return {
      name: "getInfo",
      logCaption: "get server info",
      HTTPMethod: "get",
      url: BASE_URL + "/info",
      params: {},
      validation: infoValidation
    };
  },

  getRoot (aLevel) {
    return {
      name: "getInfo",
      logCaption: "get root node lvl: " + aLevel,
      HTTPMethod: "get",
      url: BASE_URL + "/get.root",
      params: { aLevel },
      validation: nodeValidation
    };
  },

  getNodesByPath (paths: string[]) {
    return {
      name: "getNodeByPath",
      logCaption: "get nodes [...]",
      HTTPMethod: "get",
      url: BASE_URL + "/get.NodesByPath",
      params: { aPaths: "[\"" + paths.join(",") + "\"]" },
      validation: response => (response) ? response.data.result[0] : null
    };
  },

  getNodeByPath (path: string) {
    return {
      name: "getNodeByPath",
      logCaption: "get Node: " + path,
      HTTPMethod: "get",
      url: BASE_URL + "/get.NodeByPath",
      params: { aPath: "nod:" + path },
      validation: (response) => {
        const node = response.data.result[0];
        if (!isNode(node)) {
          return null;
        }
        return node;
      }
    };
  },

  updateNode (node: INode) {
    return {
      name: "updateNode",
      logCaption: "update node: " + node.nodeName,
      HTTPMethod: "post",
      url: BASE_URL + "/modify.updateNode",
      params: { modNode: node },
      validation: (response) => {
        const node = response.data.result[0];
        if (isNode(node)) {
          return node;
        }
        return null;
      }
    };
  },

  getChildNodes (modNode: INode, lvl: number = null, linkTyes = [LinkType.lt_Normal, LinkType.lt_Link]) {
    return {
      name: "getNodeByPath",
      logCaption: "get children of: " + modNode.nodeName,
      HTTPMethod: "get",
      url: BASE_URL + "/get.childNodes",
      params: {
        modNode,
        id_z: lvl || modNode.id_z,
        linktypes: "[" + String(linkTyes) + "]",
        options: []
      },
      validation: response => (response) ? response.data.result[0] : null
    };
  },

  searchByDescription (aFilter: string, language: number, options: object) {
    return {
      name: "searchByDescription ",
      logCaption: "search for: " + aFilter,
      HTTPMethod: "get",
      url: BASE_URL + "/get.searchByDescription",
      params: { aFilter, language, options },
      validation: response => (response) ? response.data.result[0] : null
    };
  },
  createChildNode (parentNode: INode, modNode: INode, linkType: LinkType = LinkType.lt_Normal) {
    return {
      name: "createChildNode",
      logCaption: "create new child of: " + parentNode.nodeName,
      HTTPMethod: "post",
      url: BASE_URL + "/modify.createChildNode",
      params: { parentNode, modNode, linkType },
      validation: response => (response) ? response.data.result[0] : null
    };
  },

  getTripleByPath (node: INode) {
    const _path = node.path.split("/");
    const db: string = _path.splice(0, 1)[0].split(":")[1];
    const lvl = 0;
    let pathStr = [
      // + "\"",
      "triple:" + db,
      ..._path,
      node.nodeName + ":" + lvl,
      URLParam.ass + AssembliesTriple.getInheritedAsTriple
      // "\"" +
    ].join("/");
    pathStr = "[" + "\"" + pathStr + "\"" + "]";
    return {
      name: "getTripleByPath",
      logCaption: "get Content of: " + node.nodeName,
      HTTPMethod: "get",
      url: BASE_URL + "/get.tripleByPath",
      params: { aPaths: pathStr },
      validation: tripleByPathValidation
    };
  },

  updateValues (modValues: IValueContainer, index) {
    const options = { Options: "X400=1", Selectors: 0, RefCount: 1 };
    return {
      name: "updateValues",
      logCaption: "update value #" + index,
      HTTPMethod: "post",
      url: BASE_URL + "/modify.updateValues",
      params: { modValues, index, options },
      validation: valueValidation
    };
  },
  getValues (modOwner: INode, modProp?: INode) {
    return {
      name: "getValues",
      logCaption: "get values from:" + modOwner.nodeName,
      HTTPMethod: "post",
      url: BASE_URL + "/get.values",
      params: { modOwner, modProp },
      validation: response => (response) ? response.data.result[0] : null
    };
  },
  createValues (modValues: IValueContainer, index: number = 0) {
    const options = { Options: "X400=1", Selectors: 0, RefCount: 1 };
    const params = { modValues, index, options };
    return {
      name: "createValue",
      logCaption: "create value: #" + index,
      HTTPMethod: "post", // post
      url: BASE_URL + "/modify.createValues",
      params,
      validation: response => (response) ? response.data.result[0] : null
    };
  },
  deleteValues (modValues: any[], index: number = 0) {
    const options = { Options: "X400=1", Selectors: 0, RefCount: 1 };
    const params = { modValues, index, options };
    return {
      name: "deleteValue",
      logCaption: "delete value: #" + index,
      HTTPMethod: "post",
      url: BASE_URL + "/modify.deleteValues",
      params,
      validation: response => (response) ? response.data.result[0] : null
    };
  },

  setContextPos (modParent: INode, arrChildNodeList: INode[]) {
    return {
      name: "setNodePosition",
      logCaption: "set node position",
      HTTPMethod: "post", // post
      url: BASE_URL + "/modify.setContextPos",
      params: { modParent, arrChildNodeList },
      validation: response => (response) ? response.data.result[0] : null
    };
  },

  deleteNode (modParent: INode, modNode: INode, Options:object = {}) {
    return {
      name: "deleteNode",
      logCaption: "delete node " + modNode.nodeName,
      HTTPMethod: "get", // post
      url: BASE_URL + "/modify.deleteNode",
      params: { modParent, modNode, Options },
      validation: response => (response) ? response.data.result[0] : null
    };
  },

  createLinkTo (fromModNode:INode, toModNode: INode, linkType = LinkType.lt_Link) { // options
    return {
      name: "createLinkTo",
      logCaption: "create link" + fromModNode.nodeName,
      HTTPMethod: "post", // post
      url: BASE_URL + "/modify.createLinkTo",
      params: { fromModNode, toModNode, linkType }, // options
      validation: response => (response) ? response.data.result[0] : false
    };
  },

  // deleteLink (fromModNode:INode, toModNode: INode, linkType = LinkType.lt_Link) { // options
  deleteLink (modNode: INode) { // options
    return {
      name: "deleteLink",
      logCaption: "delete link" + modNode.nodeName,
      HTTPMethod: "post", // post
      url: BASE_URL + "/modify.deleteLinksBySrcDestID",
      params: { modNode }, // options
      validation: response => (response) ? response.data.result[0] : false
    };
  },

  pathOfNode (modOwner: INode) {
    return {
      name: "pathOfNode",
      logCaption: "path of" + modOwner.nodeName,
      HTTPMethod: "post", // post
      url: BASE_URL + "/get.pathOfNode",
      params: { modOwner }, // options
      validation: response => (response) ? response.data.result[0] : false
    };
  },

  emptyValues (modOwner: INode, modProp: INode, count: number = 1) {
    return {
      name: "emptyValues",
      logCaption: "create empty value object for: " + modProp.nodeName,
      HTTPMethod: "post", // post
      url: BASE_URL + "/get.emptyValues",
      params: { modOwner, modProp, count }, // options
      validation: emptyValueValidation
    };
  },

  getRestriction (fromNode: INode, toResNode: INode) {
    return {
      name: "getRestriction",
      logCaption: "get restriction: " + toResNode.nodeName,
      HTTPMethod: "post", // post
      url: BASE_URL + "/modify.getRestriction",
      params: { fromNode, toResNode }, // options
      validation: response => (response) ? response.data.result : null
    };
  },
  setRestriction (fromNode: INode, toResNode: INode, modRes: boolean) {
    return {
      name: "getRestriction",
      logCaption: "set restriction: " + toResNode.nodeName,
      HTTPMethod: "post", // post
      url: BASE_URL + "/modify.setRestriction",
      params: { fromNode, toResNode, modRes }, // options
      validation: response => (response) ? response.data.result : null
    };
  },

  sizeValues (modValues: IValueContainer, count: number = 1) {
    return {
      name: "sizeValue",
      logCaption: "size value",
      HTTPMethod: "post", // post
      url: BASE_URL + "/modify.getRestriction",
      params: { modValues, count }, // options
      validation: response => (response) ? response.data.result : null
    };
  },

  putStream (LocalFile:string, stream:string) {
    return {
      name: "uploadFile",
      logCaption: "upload file to " + LocalFile,
      HTTPMethod: "post", // post
      url: BASE_URL + "/modify.putStream",
      params: [LocalFile, stream, null], // options
      isArray: true,
      validation: response => (response) ? response.data.result : null
    };
  },

  delFile (remoteFile: string, _) {
    return {
      name: "deleteFile",
      logCaption: "delete file " + remoteFile,
      HTTPMethod: "post", // post
      url: BASE_URL + "/modify.delFile",
      params: { remoteFile }, // options
      validation: response => (response) ? response.data.result : null
    };
  }
} as unknown as {
  getTripleByPath(node:INode):object,
  getRoot(lvl:number):INode,
  createChildNode(parentNode: INode, modNode: INode, linkType ?: LinkType):Promise<INode>,
  getChildNodes(node, lvl?:number):Promise<INode[]>,
  updateValues (modValues: IValueContainer, index):object,
  searchByDescription(aFilter: string, language: number, options: object) :object[],
  execLanguages ():object[],
  getValues (modOwner: INode, modProp?: INode):IValueContainer[]
  getInfo(): { Authentification:string, Domain:string }
  getNodesByPath (paths: string[]): Promise<object[]>
  loginBasicAuth (auth: string) :boolean
  execEnvironment(): {domains: IAPIDomains, variables:object }
  loginNone(userName):string
  execEnvironment():object
  createValues (modValues: IValueContainer, index?: number):IValueContainer
  deleteValues (modValues: any[], index?: number):Promise<IValueContainer>
  getNodeByPath(path:string):Promise<INode>,
  setContextPos (modParent: INode, arrChildNodeList: INode[]):Promise<boolean>
  deleteNode (modParent: INode, modNode: INode, Options?:object): Promise<boolean>
  createLinkTo (fromModNode:INode, toModNode: INode, linkType?:LinkType) :Promise<boolean>
  deleteLink (modNode: INode):Promise<boolean>,
  pathOfNode(modOwner: INode):Promise<string>,
  emptyValues(modOwner: INode, modProp: INode, count?: number):Promise<IValueContainer>,
  getRestriction (fromNode: INode, toNode: INode):Promise<any[]>,
  setRestriction (fromNode: INode, toResNode: INode, modRes: boolean):Promise<any[]>,
  sizeValues (modValues: IValueContainer, count?: number):Promise<IValueContainer>
  putStream(LocalFile:string, stream:unknown):Promise<object>,
  delFile(remoteFile: string, options?: object): Promise<Boolean>
};
