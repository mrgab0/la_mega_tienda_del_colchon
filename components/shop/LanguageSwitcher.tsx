"use client";

import { usePathname, useRouter } from "next/navigation";

export function LanguageSwitcher() {
  const pathname = usePathname();
  const router = useRouter();

  const isEnglish = pathname?.startsWith("/en");

  const toggleLanguage = (targetLocale: "es" | "en") => {
    try {
      localStorage.setItem("megacolchon_preferred_lang", targetLocale);
      document.cookie = `megacolchon_lang=${targetLocale}; path=/; max-age=31536000; SameSite=Lax`;
    } catch (_) {}

    let newPath = pathname || "/";

    if (targetLocale === "es") {
      if (newPath.startsWith("/en")) {
        newPath = newPath.replace(/^\/en/, "") || "/";
      } else if (newPath.startsWith("/es")) {
        newPath = newPath.replace(/^\/es/, "") || "/";
      }
    } else {
      if (newPath.startsWith("/es")) {
        newPath = newPath.replace(/^\/es/, "/en");
      } else if (!newPath.startsWith("/en")) {
        newPath = newPath === "/" ? "/en" : `/en${newPath}`;
      }
    }

    router.push(newPath);
  };

  return (
    <div className="flex items-center bg-[#FAF2FF] dark:bg-[#1A032A] p-1 rounded-full border border-purple-200 dark:border-purple-800/60 text-[11px] font-extrabold text-stone-700 dark:text-purple-200 shadow-inner">
      <button
        type="button"
        onClick={() => toggleLanguage("es")}
        className={`px-2.5 py-1 rounded-full transition-all flex items-center gap-1 ${
          !isEnglish
            ? "bg-[#8B09CD] dark:bg-[#A507FA] text-white shadow-sm font-black"
            : "text-stone-700 dark:text-purple-300 hover:text-[#8B09CD] dark:hover:text-white font-bold"
        }`}
        title="Cambiar a Español"
      >
        <span>🇻🇪</span>
        <span>ES</span>
      </button>
      <button
        type="button"
        onClick={() => toggleLanguage("en")}
        className={`px-2.5 py-1 rounded-full transition-all flex items-center gap-1 ${
          isEnglish
            ? "bg-[#8B09CD] dark:bg-[#A507FA] text-white shadow-sm font-black"
            : "text-stone-700 dark:text-purple-300 hover:text-[#8B09CD] dark:hover:text-white font-bold"
        }`}
        title="Switch to English"
      >
        <span>🇺🇸</span>
        <span>EN</span>
      </button>
    </div>
  );
}
