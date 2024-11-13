import { IContext } from "~/types";
import { fileToBase64 } from "~/utils/tsUtils";
import { PredefNames } from "~/constants";

export async function login (context:IContext, params:{userName:string, password:string} = null) {
  let response = null;
  let loggedIn = false;
  let session_id = "";
  let auth = context.$cStore.app.user.auth;
  if (params.userName) {
    auth = btoa(params.userName + ":" + params.password);
  }
  const authType = context.$cStore.app.server.authType;

  switch (authType) {
    // case undefined: { return false; }
    // case "": { return false; }
    case "auth_Disable": {
      loggedIn = true;
      break;
    }
    case "auth_HttpBasic": {
      loggedIn = await context.$api.requests.loginBasicAuth(auth);
      break;
    }
    case "auth_None": {
      response = await context.$api.requests.loginNone(params.userName);
      session_id = parseInt(response.split("+")[0]).toString(16);
      loggedIn = true;
      break;
    }
  }

  const p = {
    name: params.userName,
    pw: params.password,
    loggedIn,
    auth,
    session_id
  };
  context.$cStore.app.setUser(p);

  return loggedIn;
}

export async function uploadFile (file:any, folderPath:string, context:IContext) {
  /**
   * uploads File to Server
   *
   * @param  folderPath  from (node as INode).path
   * @param  file  from drop event
   * @return response of request call
   */
  let response = null;
  const byteString = await fileToBase64(file);
  const p = folderPath.split("/");
  p.shift();
  const filePath = ["file:" + PredefNames.device.localassets, ...p, file.name].join("/");
  response = await context.$api.requests.putStream(filePath, byteString);
  return response;
}
