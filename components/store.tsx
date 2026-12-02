"use client";
import {
  createContext,
  useContext,
  useSyncExternalStore,
  useState,
  type ReactNode,
} from "react";
import {
  restore,
  serialize,
  validLine,
  storageKey,
  type Line,
} from "@/lib/cart";
export const sample = { name: "Andrea Ejemplo", contact: "andrea@example.com" };
export const initialReservation = {
  ...sample,
  date: "",
  time: "",
  guests: "2",
  comments: "",
};
const empty: Line[] = [];
let cached: Line[] | undefined;
const listeners = new Set<() => void>();
function snapshot() {
  if (!cached) {
    try {
      cached = restore(localStorage.getItem(storageKey));
    } catch {
      cached = [];
    }
  }
  return cached;
}
function subscribe(notify: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key === storageKey || event.key === null) {
      cached = undefined;
      notify();
    }
  };
  listeners.add(notify);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(notify);
    window.removeEventListener("storage", onStorage);
  };
}
function setLines(next: Line[] | ((old: Line[]) => Line[])) {
  cached = typeof next === "function" ? next(snapshot()) : next;
  try {
    localStorage.setItem(storageKey, serialize(cached));
  } catch {}
  listeners.forEach((notify) => notify());
}
function useModel() {
  const lines = useSyncExternalStore(subscribe, snapshot, () => empty);
  const ready = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const [bag, setBag] = useState(false),
    [order, setOrder] = useState(sample),
    [reservation, setReservation] = useState(initialReservation);
  function save(line: Line) {
    if (!validLine(line)) return false;
    setLines((old) =>
      old.some((l) => l.key === line.key)
        ? old.map((l) => (l.key === line.key ? line : l))
        : [...old, line],
    );
    return true;
  }
  return {
    lines,
    ready,
    save,
    remove: (key: string) =>
      setLines((old) => old.filter((l) => l.key !== key)),
    clear: () => setLines([]),
    bag,
    setBag,
    order,
    setOrder,
    reservation,
    setReservation,
  };
}
const Context = createContext<ReturnType<typeof useModel> | null>(null);
export function Provider({ children }: { children: ReactNode }) {
  return <Context.Provider value={useModel()}>{children}</Context.Provider>;
}
export function useShop() {
  const value = useContext(Context);
  if (!value) throw Error("Falta el contexto del pedido");
  return value;
}
