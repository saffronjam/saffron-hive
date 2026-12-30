import { onExternalChanges } from "$lib/external-changes";

/** Refreshes clean editors and holds remote changes until dirty edits are discarded. */
export function createEditorRefresh<T>(options: {
  read: () => Promise<T>;
  fingerprint?: (value: T) => string;
  apply: (value: T) => void;
  dirty: () => boolean;
  busy: () => boolean;
}) {
  const fingerprint = options.fingerprint ?? ((value: T) => JSON.stringify(value));
  let baseline = "";
  let conflict = $state(false);
  let generation = 0;
  function accept(value: T) {
    generation++;
    baseline = fingerprint(value);
    conflict = false;
  }
  async function refresh(discard = false) {
    if (options.busy()) return;
    const current = ++generation;
    try {
      const value = await options.read();
      if (current !== generation || options.busy()) return;
      if (!discard && fingerprint(value) === baseline) return;
      if (!discard && options.dirty()) {
        conflict = true;
        return;
      }
      options.apply(value);
      accept(value);
    } catch {
      // A failed refresh must not replace the last successfully loaded draft.
    }
  }
  onExternalChanges(() => {
    void refresh();
  });
  return {
    get conflict() {
      return conflict;
    },
    async load() {
      const value = await options.read();
      options.apply(value);
      accept(value);
    },
    accept,
    refresh,
  };
}
