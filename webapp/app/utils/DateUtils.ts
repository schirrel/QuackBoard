const DateUtils = {
  parseDate(date: string) {
    if (date.length === 10) {
      return new Date(`${date}T23:59:59.000Z`)
    }
    new Date(date);
  },
  dateFormatter(date: Date | string) {
    const parsed = date instanceof Date ? date : DateUtils.parseDate(date);
    return new Intl.DateTimeFormat("pt-BR", {
        year: "numeric",
        month: "long",
        day: '2-digit'
    }).format(parsed);
  },
};

export default DateUtils;