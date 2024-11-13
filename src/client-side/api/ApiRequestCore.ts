import { apiRequestParams } from "~/core/api/apiRequestParams";
import { requestRetryDelay } from "~/constants/appCoreConsts";
import { IResponse } from "~/core/api/types/responses";
import { getRandomId } from "~/utils/tsUtils";
import { IContext } from "~/types";
import { login } from "~/core/api/apiFunctions";

interface IRequestParams {
  type:string,
  axiosParams:[string, object],
  name:string,
  validation?:(response:object)=>any
}

export class APIRequestCore {
  context:IContext
  logCallback = null
  retryCallback = null
  qStore = null
  axios = null
  loginBasicAuth: (auth: string) => boolean
  loginNone: (userName: string) => boolean

  constructor (context, callbacks) {
    this.context = context;
    this.axios = context.$axios;
    this.logCallback = callbacks.onLog;
    this.retryCallback = callbacks.onRetry;
    this.qStore = context.$qStore;
    for (const key in apiRequestParams) {
      this[key] = async function () { //= >
        return await this.request(apiRequestParams[key](...arguments));
      };
    }
  }

  buildRequest () {
    const request = { params: { session_signature: "" } };
    request["withCredentials"] = true;
    request["headers"] = { Authorization: "Basic " + this.context.$cStore.app.user.auth };
    if (this.context.$cStore.app.user.loggedIn) {
      request["params"]["session_signature"] = this.context.$cStore.app.user.session_id;
    }
    return request;
  }

  private createHeader () {
    const authType = this.context.$cStore.app.server.authType;
    if (authType === "auth_Disable") {
      return {};
    }
    else if (authType === "auth_HttpBasic") {
      return this.buildRequest();
    }
    else if (authType === "auth_None") {
      return { session_signature: this.context.$cStore.app.user.session_id };
    }
  }

  private getLogId (params) {
    return [params.name, getRandomId(3)].join("-");
  }

  private async request (params) {
    if (this.context.$appCore.offline) {
      return;
    }
    const logId = this.getLogId(params);
    const header = this.createHeader();

    const data = (params.HTTPMethod === "get") ? { params: params.params } : params.params;

    this.logCallback({
      id: logId,
      name: params.name,
      logCaption: params.logCaption,
      state: "loading",
      kind: "request",
      tag: params.url
    });

    const makeRequest = async (retries: number) => {
      try {
        let r = null;
        if (params.isArray) {
          r = await this.axios[params.HTTPMethod](params.url, data, { headers: { "Content-Type": "application/json" } });
        }
        else {
          r = await this.axios[params.HTTPMethod](params.url, {
            ...header,
            ...data
          });
        }
        const response = r;
        if (!this.validateResponse(response)) {
          this.logCallback({ id: logId, state: "error", msg: "erroneous response" });
        }
        this.logCallback({ id: logId, state: "done", msg: "finished" });
        return response;
      }
      catch (err) {
        if (!err.response) {
          // no response
        }
        else if (err.response.status === 406) {
          return null;
        }
        else if (err.response.status === 403) {
          // Auth failed
          if (params.url.search("/auth") === -1) {
            // (if request is not the login request)
            const user = this.context.$cStore.app.user;
            const loggedIn = await login(this.context, { userName: user.name, password: user.pw });
            if (loggedIn) {
              header["session_signature"] = user.session_id;
            }
            else if (retries === 1) {
              this.context.$cStore.app.setUser({ loggedIn: false });
              this.logCallback({ id: logId, state: "failed", msg: "user logged out" });
              return null;
            }
          }
        }

        if (retries === 0) {
          this.logCallback({ id: logId, state: "failed", msg: "request " + params.name + " failed" });
          return null;
        }
        const log = {
          id: logId,
          state: "loading",
          msg: "retry request " + params.name + " (retry nr:" + (4 - retries) + " )"
        };
        this.logCallback(log);
        this.retryCallback(log);
        // delay
        await new Promise<void>((resolve) => {
          setTimeout(() => resolve(), requestRetryDelay);
        });
        return await makeRequest(retries - 1);
      }
    };
    const response = await makeRequest(3);
    const r = params.validation(response);
    if (!r) {
      this.logCallback({ id: logId, state: "error", msg: "response validation faild" });
      return null;
    }
    return r;
  }

  private validateResponse (res: IResponse) {
    return (res && res.status === 200 && res.data);
  };
}
