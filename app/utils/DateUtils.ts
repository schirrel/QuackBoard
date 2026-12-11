const DateUtils = {
  dateFormatter(date: Date) {
    return new Intl.DateTimeFormat("pt-BR", {
        year: "numeric",
        month: "long",
        day: "numeric",
    }).format(date);
  },
};

export default DateUtils;