import * as z from "zod";
import type { CalendarDate } from "@internationalized/date";

const dateValidation = (val?: unknown) => {
    if (typeof val !== "string" || !val) {
        return false;
    }
    const parsedDate = new Date(`${val}T23:59:59.000Z`)
    return Number.isNaN(parsedDate.getTime()) ? false : parsedDate;
}

export const schema = z.object({
  name: z.string("Por favor, digite ao menos duas palavras").refine(
    (val) => {
      if (!val || val.trim() === "") return true;
      const words = val
        .trim()
        .split(/\s+/)
        .filter((word) => word.length > 0);
      return words.length >= 2;
    },
    {
      message: "Por favor, digite ao menos duas palavras",
    },
  ),
  client: z.string("Por favor, digite ao menos uma palavra"),
  startDate:z.custom<CalendarDate | string>(
   val => dateValidation(val),
    { message: 'Selecione uma data válida' }
  ),
  endDate: z.custom<CalendarDate | string>(
   val => dateValidation(val),
    { message: 'Selecione uma data válida' }
  )
});
