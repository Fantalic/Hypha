/* import TableTree from "~/components/elements/TableTree/TableTree.vue";
import { IRowData } from "~/components/elements/TableTree/types"; */

export const defaultKeybindings = {
  focusPrevious: ["Control+ArrowUp", "Control+ArrowLeft"],
  focusNext: ["Tab", "Control+ArrowDown", "Control+ArrowRight"],
  addToSelectList: ["Control+Shift+Enter", "Shift+Enter"],
  addPreviousToSelectList: ["Control+Shift+ArrowUp", "Shift+ArrowUp", "Control+Shift+ArrowLeft", "Shift+ArrowLeft"],
  addNextToSelectList: ["Control+Shift+ArrowDown", "Shift+ArrowDown", "Control+Shift+ArrowRight", "Shift+ArrowRight"],
  select: ["Enter"],
  unSelect: ["Escape"]
};

export function initFcUnitKeyBindings (fcUnit) {
  function addToList (idx) {
    const fc = fcUnit.focusList[idx];
    fcUnit.addToSelectList(fc); // { keep: false }
    fc.focus();
  }

  const keyBoundFunctions = {
    select (owner) {
      console.log(owner);
      owner.clearSelectedList();
      owner.focusList[owner.focusedIdx].select();
    },
    focusPrevious (_) {
      fcUnit.focusNext(-1);
    },
    focusNext (_) {
      fcUnit.focusNext(1);
    },
    addToSelectList (_) {
      addToList(fcUnit.focusedIdx);
    },
    addPreviousToSelectList (_) {
      const idx = (fcUnit.focusList.length - 1 < fcUnit.focusedIdx - 1) ? 0 : fcUnit.focusedIdx - 1;
      addToList(idx);
    },
    addNextToSelectList (_) {
      const idx = (fcUnit.focusList.length - 1 < fcUnit.focusedIdx + 1) ? 0 : fcUnit.focusedIdx + 1;
      addToList(idx);
    },
    unSelect (owner) {
      console.log("unSelect");
      console.log(owner);
      console.log("parent ? ");
      console.log(owner.fParent.elementId);
      console.log(owner.fParent);
      owner.fParent.select({ selectChildControl: false });
      // owner.clearSelectedList();
    }

    /*    delete (_) {
      table.removeSelectedElements();
    } */
  };

  const bindings = {};
  for (const funcKey in defaultKeybindings) {
    for (const idx in defaultKeybindings[funcKey]) {
      bindings[defaultKeybindings[funcKey][idx]] = keyBoundFunctions[funcKey];
    }
  }

  return bindings;
}
