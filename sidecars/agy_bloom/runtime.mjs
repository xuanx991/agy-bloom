export function pageInstallAgyBloomRuntime(owner, hash) {
  const previous = globalThis.__agyBloomRuntime;
  if (previous?.owner > owner) return 'superseded';
  if (previous?.owner === owner && previous?.hash === hash) return true;
  previous?.dispose?.();

  let disposed = false;
  let effect = null;
  let timer = 0;

  const api = {
    owner,
    hash,
    sync() {
      if (!disposed) effect?.sync();
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      clearInterval(timer);
      effect?.dispose();
      effect = null;
      if (globalThis.__agyBloomRuntime === api) delete globalThis.__agyBloomRuntime;
    },
  };
  globalThis.__agyBloomRuntime = api;

  try {
    const instance = window.AgyBloom.create({
      hostId: 'agy-bloom',
      storageKey: 'agy-bloom-enabled',
    });
    effect = instance;
    Promise.resolve(instance.mount()).catch(() => {
      instance.dispose();
      if (effect === instance) effect = null;
      clearInterval(timer);
      if (globalThis.__agyBloomRuntime === api) delete globalThis.__agyBloomRuntime;
    });
  } catch {
    if (globalThis.__agyBloomRuntime === api) delete globalThis.__agyBloomRuntime;
    return 'error';
  }

  timer = setInterval(api.sync, 1500);
  api.sync();
  return true;
}
