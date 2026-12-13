// src/lib/useThemeChoice.js
//
// The one way UI controls record an explicit theme choice: it updates this
// device immediately and, when someone is signed in, queues the same value as
// their account preference (retried by AccountThemeSync if the request fails).
import { useCallback } from "react";

import { useAuth } from "@/context/AuthContext.jsx";
import { queueAccountThemeSave } from "@/lib/accountTheme.js";
import { useTheme } from "@/lib/theme.js";
import { isTheme } from "@/lib/themePreference.js";

export function useThemeChoice() {
  const { user, updateUser } = useAuth();
  const { theme, setTheme } = useTheme();
  const userId = String(user?._id || "");

  const chooseTheme = useCallback(
    async (next) => {
      if (!isTheme(next)) return null;

      setTheme(next);
      if (!userId) return null;

      const result = await queueAccountThemeSave(userId, next);
      updateUser(result?.user || { themePreference: next });
      return result;
    },
    [setTheme, updateUser, userId],
  );

  const toggleTheme = useCallback(
    () => chooseTheme(theme === "dark" ? "light" : "dark"),
    [chooseTheme, theme],
  );

  return { theme, chooseTheme, toggleTheme };
}
