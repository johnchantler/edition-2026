import { TZDate } from "@date-fns/tz";
import { type Locale, format } from "date-fns";
import { sv } from "date-fns/locale";

// Site locales whose month and weekday names are translated in spelled-out dates;
// any other locale falls back to English.
const dateLocales: Record<string, Locale> = { sv };

const formatDate = ({
  date,
  withTime = true,
  timeZone,
  template,
}: {
  date: string;
  withTime?: boolean;
  timeZone: string;
  template: string;
}) => {
  if (withTime) {
    return format(new TZDate(date, timeZone), `${template} • h.mmaaa`)
      .split(".00")
      .join("");
  }
  return format(new TZDate(date, timeZone), template);
};

export const formatDateRange = ({
  start,
  end,
  timeZone,
  withTime,
  monthNames = false,
  locale,
  template = monthNames ? "EEEE d. MMMM yyyy" : "EEEE d.M.yy",
}: {
  start: string;
  end: string;
  timeZone: string;
  withTime?: boolean;
  // Spell out the month ("12. december 2026", "3.—4. april 2027") instead of
  // numbers ("12.12.26")
  monthNames?: boolean;
  // Site locale (e.g. "sv"): translates spelled-out month and weekday names
  locale?: string;
  template?: string;
}) => {
  const startDate = new TZDate(start, timeZone);
  const endDate = new TZDate(end, timeZone);

  const isMultiDay =
    startDate.getDay() !== endDate.getDay() ||
    startDate.getMonth() !== endDate.getMonth() ||
    startDate.getFullYear() !== endDate.getFullYear();

  if (!isMultiDay) {
    if (monthNames) {
      // Same as formatDate, but in the site's language
      const dateLocale = locale ? dateLocales[locale] : undefined;
      const formatted = format(startDate, template, { locale: dateLocale });
      return withTime
        ? `${formatted} • ${format(startDate, "h.mmaaa").split(".00").join("")}`
        : formatted;
    }
    return formatDate({ date: start, withTime, template, timeZone });
  }

  const isSameMonth =
    startDate.getMonth() === endDate.getMonth() &&
    startDate.getFullYear() === endDate.getFullYear();

  if (monthNames) {
    const day = (date: Date) => `${format(date, "d")}.`;
    const dateLocale = locale ? dateLocales[locale] : undefined;
    const month = (date: Date) => format(date, "MMMM", { locale: dateLocale });
    const year = format(endDate, "yyyy");
    return isSameMonth
      ? `${day(startDate)}—${day(endDate)} ${month(endDate)} ${year}`
      : `${day(startDate)} ${month(startDate)}—${day(endDate)} ${month(endDate)} ${year}`;
  }

  if (isSameMonth) {
    return `${format(new TZDate(start, timeZone), "d")}—${formatDate({ date: end, withTime: false, timeZone, template: "d.M.yy" })}`;
  }

  return `${format(new TZDate(start, timeZone), "d")}.${format(new TZDate(startDate, timeZone), "M")}—${format(new TZDate(endDate, timeZone), "d")}.${format(new TZDate(endDate, timeZone), "M")}.${format(new TZDate(endDate, timeZone), "yy")}`;
};
