"use client";

import { createContext, useContext, useEffect, useState, useSyncExternalStore, type ReactNode } from "react";

const SignalContext = createContext<{ on: boolean; toggle: () => void }>({ on: true, toggle: () => {} });

export const useSignal = () => useContext(SignalContext);

function subscribe(onChange: () => void) {
  window.addEventListener("online", onChange);
  window.addEventListener("offline", onChange);
  return () => {
    window.removeEventListener("online", onChange);
    window.removeEventListener("offline", onChange);
  };
}

/** The signal is off when the visitor switches it off, or when the browser really has no connection. */
export function SignalProvider({ children }: { children: ReactNode }) {
  const online = useSyncExternalStore(subscribe, () => navigator.onLine, () => true);
  const [switchedOn, setSwitchedOn] = useState(true);
  const on = online && switchedOn;

  useEffect(() => {
    document.documentElement.dataset.signal = on ? "on" : "off";
  }, [on]);

  return (
    <SignalContext value={{ on, toggle: () => online && setSwitchedOn((value) => !value) }}>{children}</SignalContext>
  );
}

export function SignalSwitch() {
  const { on, toggle } = useSignal();

  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label="Signal"
      onClick={toggle}
      title="See how the site behaves without a connection"
      className="btn max-md:w-[38px] max-md:px-0"
    >
      <span className="flex h-3.5 items-end gap-0.5" aria-hidden="true">
        {[5, 8, 11, 14].map((height, i) => (
          <span
            key={height}
            style={{ height, transitionDelay: `${(on ? i : 3 - i) * 70}ms` }}
            className={`w-1 rounded-[1px] transition-colors duration-200 ${on ? "bg-accent" : "bg-line"}`}
          />
        ))}
      </span>
      <span className="max-md:hidden">{on ? "Signal on" : "Signal off"}</span>
    </button>
  );
}

export function SignalNotice() {
  const { on } = useSignal();

  return (
    <div role="status">
      {!on && (
        <p className="bg-fill px-[18px] py-2.5 text-sm text-on-fill md:px-7">
          No signal. Everything here still works, and a message you write now will wait until you’re back.
        </p>
      )}
    </div>
  );
}
