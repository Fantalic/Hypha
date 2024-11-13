import { IKeyBinding, IKeyBindings, TKeys } from "~/core/KeyControl/types";
import { keyBoundFunctions } from "~/core/KeyControl/keyBoundFunctions";
import { arrayEquals, lastElement } from "~/utils/tsUtils";
import { IContext } from "~/types";

export function getBindingsFromSettings (settings) {
  const bindings = {};
  for (const funcName in settings) {
    for (const idx in settings[funcName]) {
      bindings[settings[funcName][idx]] = keyBoundFunctions[funcName];
    }
  }
  return bindings;
}

export const KeyBindingsControlPlugin = {
  _keyCombo: [],
  bindings: {},
  keyBoundFunctions: {},
  context: {},
  keyDown: "",

  addBindings (owner, list: ([TKeys[], Function])[]) {
    if (!list) {
      return;
    }
    list.forEach((binding) => {
      this.addBinding(binding[0], binding[1], owner);
    });
  },

  addBinding (binding: string[], func: (owner, context:IContext)=>void, owner = null) {
    if (!binding || !Array.isArray(binding)) {
      return;
    }
    if (!func) {
      this.destroyBinding(binding);
    }

    // place binding in bindings tree
    let target = this.bindings;
    binding.forEach((key, idx) => {
      if (!target[key]) {
        target[key] = {};
      }
      if (!binding[idx + 1]) {
        (<IKeyBinding>target[key]) = {
          owner,
          call: func,
          destroy: () => {
            this.destroyBinding(binding);
          }
        };
      }
      else {
        target = <IKeyBindings> target[key];
      }
    });
  },

  destroyBinding (path: string[]) {
    let bindingPath = this.bindings;
    let key;
    while (path.length > 1) {
      key = path.shift();
      if (!bindingPath[key]) {
        return;
      }
      bindingPath = <IKeyBindings> bindingPath[key];
    }
    if (bindingPath[key]) {
      delete bindingPath[key]["call"];
      delete bindingPath[key]["destroy"];
    }
    delete bindingPath[key];
  },

  callKeyBinding (e) {
    const keysPressed = [...this._keyCombo, e.key];

    let binding:IKeyBinding|IKeyBindings = this.bindings;
    for (const idx in keysPressed) {
      const key = keysPressed[idx];
      if (!binding[key]) {
        this._keyCombo = [];
        return;
      }
      else {
        binding = binding[key];
      }
    }
    if (binding) {
      binding = <IKeyBinding> binding;
      this._keyCombo.push(e.key);
      if (binding.owner && binding.owner.disabledKeyBindings) {
        for (const idx in binding.owner.disabledKeyBindings) {
          const b = binding.owner.disabledKeyBindings[idx];
          if (arrayEquals(b, this._keyCombo)) {
            return;
          }
        }
      }
      if (binding.call) {
        binding.call(binding.owner, this.context);
        // TODO: call loop ... has to be in binding, because new fc instance..
      }
      this.stop(e);
    }
  },

  stop (e) {
    // prevent default editor-key event
    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();
    return false;
  },

  initListener () {
    document.onkeydown = (e) => {
      if (this.bindings) {
        this.callKeyBinding(e);
      }
    };
    document.onkeyup = (e) => {
      const idx = this._keyCombo.indexOf(e.key);
      if (idx !== -1) {
        this._keyCombo.splice(idx, this._keyCombo.length - idx);
        if (lastElement(this._keyCombo) === e.key) {
          this.keyDown = "";
        }
      }
    };
  }
};

export function initKeyBindingsControlPlugin (context) {
  KeyBindingsControlPlugin.context = context;
  return KeyBindingsControlPlugin;
}
