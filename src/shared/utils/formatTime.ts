interface FormatTimeOptions {
  hour12?: boolean;
  showSeconds?: boolean;
  locale?: string;
}

export const formattedTime = (time: Date, options?: FormatTimeOptions) => {
  const { hour12, showSeconds, locale = "default" } = options || {};

  return new Intl.DateTimeFormat(locale, {
    hour: "2-digit",
    minute: "2-digit",
    second: showSeconds ? "2-digit" : undefined,
    hour12,
  }).format(time);
};
