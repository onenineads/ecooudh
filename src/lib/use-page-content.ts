import { HOME_DEFAULTS, type SectionKey } from "./homepage-defaults";

/** Static page content defaults. */
export function usePageContent<K extends SectionKey>(key: K): Record<keyof (typeof HOME_DEFAULTS)[K], string> {
  return HOME_DEFAULTS[key] as Record<keyof (typeof HOME_DEFAULTS)[K], string>;
}
