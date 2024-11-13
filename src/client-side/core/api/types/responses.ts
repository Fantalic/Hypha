import { DataType, TNodetype, SubType, TableSource, TableSourcePow2 } from "~/core/api/types/apiTypes";
export interface IResponse {
  status: number
  data ?: {
    result?: any[]
  }
}

export interface INode {
  id_z: number;
  nodeName:string,
  nodeID:number,
  nodeType:TNodetype,
  attribs:string,
  createDate:string,
  accessDate:string,
  lastUser:string,
  dataType:DataType
  pos:number,
  tag:number,
  tagS:string,
  cod?:string,
  nodeCod:string
  desc: string[],
  path:string,
  mediaName?:string,
  subType:SubType,
  refID:number
  isDummy?:boolean
}

export interface IBaseValueContainer {
  count:number,
  id_z:number,
  modelID:number,
  ownerID:number,
  propID:number,
  refID?:number,
  values:(IValueNum|IValueMemo|IValueReference|IValueText|IValueMedia)[]
}

export interface IBaseValue {
  attribs?:string,
  createDate?:string,
  lastAccess?:string,
  lastUser?:string
  tag?:number,
  tagS?:string,
  unitId?:number,
  valueID?:number,
}

export interface IValueNum extends IBaseValue{
  min:number,
  max:number
}
export interface IValueMemo extends IBaseValue{
  maxLanguages:number,
  desc:string[]
}
export interface IValueReference extends IBaseValue {
    refId: number;
}
export interface IValueDate extends IBaseValue {
  cod:string,
  date1:string,
  date2:string
}
export interface IValueText extends IBaseValue {
  cod:string,
  maxLanguages:number,
  desc:string[]
}
export interface IValueMedia extends IBaseValue {
  refId: number;
  maxLanguages:number,
  mediaName:string,
  desc:string[]
}

export interface IValueContainer {
  tableSource:TableSource
  tableSources:TableSourcePow2
  valueText ?:IBaseValueContainer
  valueMedia ?: IBaseValueContainer
  valueReference ?: IBaseValueContainer
  valueMemo?:IBaseValueContainer
  valueNumber?: IBaseValueContainer
}

export interface IResponseError {
  errorCode: number,
  errorText: string
}
export interface IResponseInfo {
  languages: any[]
  Authentification:string
  Domain:string
}
export interface IGetChildrenResult {
    result:object[]
}

export interface ILoginResult {
  result:string
}

export interface IRestApiResponse {
  status: number
  data ?: {
    result: any
  }
}

export interface IObjectValues { // modNodeValues ?
  valueID:number,
  attribs:string,
  createDate:string,
  accessDate:string,
  lastUser:string,
  pos:number,
  tag:number,
  cod:string,
  desc: string[]
}

export function isNode (obj: any): obj is INode {
  if (obj && obj.nodeName) {
    return true;
  }
  return false;
}

export function isError (response:any): response is IResponseError {
  if (response.errorCode) {
    return true;
  }
  return false;
}
export function isValue (value:any): value is IBaseValue {
  if (value && value.propID) {
    return true;
  }
  return false;
}

interface IInfo {
  Domain:string,
  Authentification:string
}
export function isInfo (info:any): info is IInfo {
  if (info && info.Domain && info.Authentification) {
    return true;
  }
  return false;
}
