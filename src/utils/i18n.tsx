import { createI18nContext, getLanguageFromRequest } from "@oxiul/i18n";
import { createIsomorphicFn } from "@tanstack/react-start";
import { useTranslation as useTranslationRaw } from "react-i18next";
import { getRequest } from "~/server/request";
import type { Language } from "~/utils/language";
import { domain } from "~/utils/language";
import { DAY } from "~/utils/time";

const COOKIE_LANGUAGE_NAME = "LANGUAGE";
const getHeaders = createIsomorphicFn()
	.server(() => getRequest().headers)
	.client(() => undefined);

const catalogs = {
	en: () => import("~/locales/en/default.json"),
	ru: () => import("~/locales/ru/default.json"),
};

export const createAppI18n = () =>
	createI18nContext({
		backend: async ({ language }) => {
			const { default: catalog } = await catalogs[language]();
			return catalog;
		},
		domain,
		initialLanguage: getLanguageFromRequest({
			cookieName: COOKIE_LANGUAGE_NAME,
			domain,
			headers: getHeaders(),
		}),
	});

export const useTranslation = () => {
	const translation = useTranslationRaw();
	return {
		changeLanguage: async (language: Language) => {
			await translation.i18n.changeLanguage(language);
			// see https://developer.chrome.com/blog/cookie-max-age-expires?hl=ru
			await cookieStore.set({
				expires: Date.now() + DAY * 400,
				name: COOKIE_LANGUAGE_NAME,
				path: "/",
				sameSite: "lax",
				value: language,
			});
		},
		i18n: translation.i18n,
		language: translation.i18n.language as Language,
		ready: translation.ready,
		t: translation.t,
	};
};
