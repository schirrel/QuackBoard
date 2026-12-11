const DateUtils = {
  dateFormatter(date: Date | string) {
    const parsed = date instanceof Date ? date : new Date(date);
    return new Intl.DateTimeFormat("pt-BR", {
        year: "numeric",
        month: "long",
        day: "numeric",
    }).format(parsed);
  },
};

export default DateUtils;