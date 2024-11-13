import { FocusControlBase } from "~/components/core/FocusControl/FocusControlBase";
import { IContext } from "~/types";

export enum TKeys {
  Shift="Shift",
  Escape="Escape",
  Enter="Enter",
  Tab="Tab",
  Control="Control",
  ArrowLeft="ArrowLeft",
  ArrowRight="ArrowRight",
  ArrowUp="ArrowUp",
  ArrowDown="ArrowDown"
}

export interface IKeyBinding {
  call:(owner:FocusControlBase, context:IContext)=>void
  owner:FocusControlBase
  destroy:()=>void
}

export interface IKeyBindings {
  [key:string]: TKeyBinding
}

export type TKeyBinding = IKeyBinding | IKeyBindings
