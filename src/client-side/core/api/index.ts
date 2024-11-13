import { APIControl } from "~/core/api/APIControl";

export function initAPIControl (context) {
  return new APIControl(context);
}
// eslint-disable-next-line import/no-mutable-exports
