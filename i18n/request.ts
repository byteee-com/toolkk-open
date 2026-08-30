import { getRequestConfig } from "next-intl/server";

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = requested === "en" || requested === "zh-TW" ? requested : "zh";

  return {
    locale,
    messages: {},
  };
});
