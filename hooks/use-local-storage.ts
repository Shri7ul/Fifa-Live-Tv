"use client";

import { useCallback, useEffect, useState } from "react";

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(initialValue);

  useEffect(() => {
    try {
      const rawValue = window.localStorage.getItem(key);

      if (rawValue !== null) {
        setValue(JSON.parse(rawValue) as T);
      }
    } catch {
      setValue(initialValue);
    }
  }, [initialValue, key]);

  const setStoredValue = useCallback(
    (nextValue: T | ((currentValue: T) => T)) => {
      setValue((currentValue) => {
        const resolvedValue =
          typeof nextValue === "function"
            ? (nextValue as (currentValue: T) => T)(currentValue)
            : nextValue;

        try {
          window.localStorage.setItem(key, JSON.stringify(resolvedValue));
        } catch {
          // Storage may be unavailable in private browsing contexts.
        }

        return resolvedValue;
      });
    },
    [key],
  );

  return [value, setStoredValue] as const;
}
