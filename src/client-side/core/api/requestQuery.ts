import { IContext } from "~/types";

export class RequestQuery {
  context:IContext
  query={}
  delayTime= 1000
  constructor (context) {
    this.context = context;
  }

  delayRequest (id:string, request:string, params:any[]) {
    // TODO: return result
    if (this.query[id]) {
      clearTimeout(this.query[id]);
    }
    const p = new Promise((resolve, reject) => {
      this.query[id] = setTimeout(() => {
        this.context.$api.requests[request](...params).then((r) => {
          resolve(r);
        }).catch(e => reject(e));
        delete this.query[id];
      }, this.delayTime);
    });
    return p;
  }
}

export function initRequestQuery (context) {
  return new RequestQuery(context);
}
