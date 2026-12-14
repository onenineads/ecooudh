import { render, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LocaleProvider, useLocale } from "@/i18n/locale";
import { dictionaries } from "@/i18n/content";

function CurrentLanguage() {
  const { locale, dir } = useLocale();
  return <output>{locale}:{dir}</output>;
}

describe("English-only site", () => {
  it("uses English even when a previous visitor saved Arabic", async () => {
    window.localStorage.setItem("ecooudh-locale", "ar");
    document.documentElement.lang = "ar";
    document.documentElement.dir = "rtl";
    const page = render(<LocaleProvider><CurrentLanguage /></LocaleProvider>);
    await waitFor(() => expect(page.getByText("en:ltr")).toBeTruthy());
    expect(document.documentElement.lang).toBe("en");
    expect(document.documentElement.dir).toBe("ltr");
    expect(Object.keys(dictionaries)).toEqual(["en"]);
    expect(window.localStorage.getItem("ecooudh-locale")).toBeNull();
  });
});