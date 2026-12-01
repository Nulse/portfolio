import type messages from "../../messages/fr.json";
import type { routing } from "./routing";

// A wrong message key or an unknown language is a type error.
declare module "next-intl" {
  interface AppConfig {
    Locale: (typeof routing.locales)[number];
    Messages: typeof messages;
  }
}
