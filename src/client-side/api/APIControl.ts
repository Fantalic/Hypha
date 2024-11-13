import { APIRequestCore } from "~/core/api/ApiRequestCore";
import { login, uploadFile } from "~/core/api/apiFunctions";
import { TAppState } from "~/core/types";
import { requestRetryDelay } from "~/constants/appCoreConsts";
import { IContext } from "~/types";
import { apiRequestParams } from "~/core/api/apiRequestParams";
import { RequestQuery } from "~/core/api/requestQuery";
import { initAPITypes, TMET } from "~/core/api/types/apiTypes";

export class APIControl {
  context:IContext
  callbacks: {}
  types:{ MET: typeof TMET}
  requests: typeof apiRequestParams
  query:RequestQuery
  delayRequest:(id:string, request:string, params:any[]) =>void
  emits = { // TODO: use object and add option for one or multiple times used
    onError: [],
    onRetry: [],
    onLoading: [],
    onLogin: []
  }

  constructor (context) {
    this.context = context;
    this.callbacks = {
      onLog: (log) => {
        this.context.$cStore.logSystem.log(log);
        if (log.state && log.state === "failed") {
          const error = log;
          this.context.$appCore.raiseError(error);
        }
      },
      onRetry (log) {
        const error = log;
        let countdown = requestRetryDelay / 1000;
        const originMsg = error.msg;
        const retryIn = () => {
          if (countdown === 0) {
            return;
          }
          const error = log;
          error.msg = originMsg + `retry in ${countdown} seconds `;
          this.context.$appCore.raiseError(error);
          let dotCount = 3;
          const dots = () => {
            if (dotCount === 0) {
              return;
            }
            error.msg += ".";
            this.context.$appCore.raiseError(error);
            dotCount -= 1;
            setTimeout(dots, 300);
          };
          dots();

          setTimeout(retryIn, 1000);
          countdown -= 1;
        };
        retryIn();
        setTimeout(() => this.context.$cStore.app.setAppState(TAppState.loading), requestRetryDelay);
      }
    };
    this.requests = new APIRequestCore(this.context, this.callbacks) as unknown as typeof apiRequestParams;
    this.query = new RequestQuery(this.context);
    this.types = initAPITypes();
  }

  emit (key, params) {
    this.emits[key].forEach((f) => {
      f(params);
    });
    // this.emits[key] = [];
  }

  addCallback (key, func) {
    if (this.emits[key]) {
      this.emits[key].push(func);
    }
  }

  async login (userName, password) {
    // const loggedIn = await login(this.context, { userName, password });
    const loggedIn = await this.context.$appCore.run(
      login,
      [this.context, { userName, password }],
      true
    );
    this.emit("onLogin", loggedIn);
    return loggedIn;
  }

  async uplaodFile (folderPath:string, file) {
    return await this.context.$appCore.run(uploadFile, [file, folderPath, this.context], true);
  }

  async uploadFiles (folderPath:string, files) {
    for (const idx in files) {
      await this.context.$appCore.run(uploadFile, [files[idx], folderPath, this.context], true);
    }
  }

  loading (b:boolean) {
    this.emit("onLoading", b);
  }

  raiseError (error) {
  /*  this.context.$cStore.app.setAppState(TAppState.error);
    this.context.$cStore.app.setErrorMsg(error.msg); */
    this.emit("onError", error);
  }
};
