import { getDomain } from "@oxiul/i18n";
import type defaultEn from "~/locales/en/default.json";
import type defaultRu from "~/locales/ru/default.json";

export type { Language } from "@oxiul/i18n";

declare module "@oxiul/i18n" {
	// oxlint-disable-next-line typescript/consistent-type-definitions
	interface Register {
		canonicalResource: { default: typeof defaultEn };
		resources: [{ default: typeof defaultRu }];
		languages: ["en", "ru"];
		baseLanguage: "en";
		defaultNamespace: "default";
	}
}

export const domain = getDomain({
	baseLanguage: "en",
	defaultNamespace: "default",
	languages: { en: true, ru: true },
	namespaces: { default: true },
});

export const { languages } = domain;
