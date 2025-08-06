export const THIS_YEAR = +(new Date().getFullYear());
export const THIS_MONTH = +(new Date().getMonth()) + 1;

const CALENDAR_WEEKS = 6;

export function zeroPad(value, length) {
  return `${value}`.padStart(length, '0');
}

export function isDate(date) {
  const isDate = Object.prototype.toString.call(date) === '[object Date]';
  const isValidDate = date && !Number.isNaN(date.valueOf());
  return isDate && isValidDate;
}

export function isDateString(date) {
  const isString = typeof date === 'string';
  const isValidDateString =
    isString && date && new Date(date).toString() !== 'Invalid Date';

  return isString && isValidDateString;
}

export function getDateISO(date = new Date()) {
  if (!isDate(date)) return null;

  return [
    date.getFullYear(),
    zeroPad(+date.getMonth() + 1, 2),
    zeroPad(+date.getDate(), 2),
  ].join('-');
}

export function getDateDMY(date = new Date(), separator = '.') {
  if (!isDate(date)) return null;

  return [
    zeroPad(+date.getDate(), 2),
    zeroPad(+date.getMonth() + 1, 2),
    date.getFullYear(),
  ].join(separator);
}

export function getTimeDate(date = new Date()) {
  if (!isDate(date)) return null;

  return [
    zeroPad(+date.getHours(), 2),
    zeroPad(+date.getMinutes(), 2)
  ].join(':');
}

export function leapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

export function getMonthDays(month = THIS_MONTH, year = THIS_YEAR) {
  const months30 = [4, 6, 9, 11];
  const _leapYear = leapYear(year);

  return month === 2
    ? _leapYear
      ? 29
      : 28
    : months30.includes(month)
    ? 30
    : 31;
}

export function getMonthFirstDay(month = THIS_MONTH, year = THIS_YEAR) {
  const day = +new Date(`${year}-${zeroPad(month, 2)}-01`).getDay();
  if (day === 0) {
    return 7;
  }

  return day;
}

export function isSameDay(date, basedate = new Date()) {
  if (!(isDate(date) && isDate(basedate))) return false;

  const basedateDate = basedate.getDate();
  const basedateMonth = +basedate.getMonth() + 1;
  const basedateYear = basedate.getFullYear();

  const dateDate = date.getDate();
  const dateMonth = +date.getMonth() + 1;
  const dateYear = date.getFullYear();

  return (
    +basedateDate === +dateDate &&
    +basedateMonth === +dateMonth &&
    +basedateYear === +dateYear
  );
}

export function isSameMonth(value, baseValue = new Date()) {
  if (!(isDate(value) && isDate(baseValue))) return false;

  const baseValueMonth = +baseValue.getMonth() + 1;
  const baseValueYear = baseValue.getFullYear();

  const valueMonth = +value.getMonth() + 1;
  const valueYear = value.getFullYear();

  return +baseValueMonth === +valueMonth && +baseValueYear === +valueYear;
}

export function isSameYear(value, baseValue = new Date()) {
  if (!(isDate(value) && isDate(baseValue))) return false;

  const baseValueYear = baseValue.getFullYear();
  const valueYear = value.getFullYear();

  return +baseValueYear === +valueYear;
}

export function getPreviousMonth(month, year) {
  const prevMonth = month > 1 ? month - 1 : 12;
  const prevMonthYear = month > 1 ? year : year - 1;

  return { month: prevMonth, year: prevMonthYear };
}

export function getNextMonth(month, year) {
  const nextMonth = month < 12 ? month + 1 : 1;
  const nextMonthYear = month < 12 ? year : year + 1;

  return { month: nextMonth, year: nextMonthYear };
}

export function getMonths() {
  return Array.from(Array(12).keys());
}

export function getYears(year) {
  const _year = year % 12 === 1 ? year - 1 : year;

  const maxYearOfRange = Math.ceil(_year / 12) * 12 + 1;
  const minYearOfRange = maxYearOfRange - 11;

  const range = (start, stop, step) =>
    Array.from(
      { length: (stop - start) / step + 1 },
      (_, i) => start + i * step
    );

  return range(minYearOfRange, maxYearOfRange, 1);
}

export function getPreviousYears(year) {
  const yearsRange = getYears(year - 12);
  return yearsRange[0];
}

export function getNextYears(year) {
  const yearsRange = getYears(year + 12);
  return yearsRange[0];
}

export function calendar(month = THIS_MONTH, year = THIS_YEAR) {
  const monthDays = getMonthDays(month, year);
  const monthFirstDay = getMonthFirstDay(month, year);

  const daysFromPrevMonth = monthFirstDay - 1;
  const daysFromNextMonth =
    CALENDAR_WEEKS * 7 - (daysFromPrevMonth + monthDays);

  const { month: prevMonth, year: prevMonthYear } = getPreviousMonth(
    month,
    year
  );
  const { month: nextMonth, year: nextMonthYear } = getNextMonth(month, year);

  const prevMonthDays = getMonthDays(prevMonth, prevMonthYear);

  const prevMonthDates = [...new Array(daysFromPrevMonth)].map((n, index) => {
    const day = index + 1 + (prevMonthDays - daysFromPrevMonth);
    return [prevMonthYear, prevMonth, day];
  });

  const thisMonthDates = [...new Array(monthDays)].map((n, index) => {
    const day = index + 1;
    return [year, month, day];
  });

  const nextMonthDates = [...new Array(daysFromNextMonth)].map((n, index) => {
    const day = index + 1;
    return [nextMonthYear, nextMonth, day];
  });

  return [...prevMonthDates, ...thisMonthDates, ...nextMonthDates];
}
