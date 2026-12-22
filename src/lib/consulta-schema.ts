import * as z from "zod";
import type {Locale} from "@/i18n/routing";

export const interestValues = [
  "golf",
  "polo",
  "vino",
  "acompanantes",
  "a-medida",
  "extension",
  "pesca",
] as const;

export const lengthValues = ["7", "10", "tbd"] as const;

export type Interest = (typeof interestValues)[number];
export type Length = (typeof lengthValues)[number];

export type MonthOption = {
  value: string;
  label: string;
};

export type ConsultaErrorKey = "errName" | "errEmail" | "errPeople" | "errTooMany";

const optionalText = z.string().trim();

export const consultaSchema = z
  .object({
    name: z.string().trim().min(1),
    email: z.email(),
    phone: optionalText,
    from: optionalText,
    interests: z.array(z.enum(interestValues)),
    length: z.enum(lengthValues),
    when: z.string().trim().min(1),
    players: z.coerce.number().int().min(0).max(12),
    companions: z.coerce.number().int().min(0).max(12),
    message: optionalText,
  })
  .superRefine((data, ctx) => {
    const people = data.players + data.companions;
    if (people < 1) {
      ctx.addIssue({code: "custom", path: ["people"], message: "min"});
    } else if (people > 12) {
      ctx.addIssue({code: "custom", path: ["people"], message: "max"});
    }
  });

export type Consulta = z.infer<typeof consultaSchema>;

export function consultaErrorKey(error: z.ZodError): ConsultaErrorKey {
  const paths = new Set(error.issues.map((issue) => issue.path[0]));
  if (paths.has("name")) return "errName";
  if (paths.has("email")) return "errEmail";
  const peopleIssue = error.issues.find((issue) => issue.path[0] === "people");
  if (peopleIssue?.message === "max") return "errTooMany";
  return "errPeople";
}

function firstParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export function parseConsultaQuery(
  interes: string | string[] | undefined,
  duracion: string | string[] | undefined,
): {interest: Interest | null; length: Length | null} {
  const interestParam = firstParam(interes);
  const lengthParam = firstParam(duracion);

  return {
    interest: interestValues.find((value) => value === interestParam) ?? null,
    length: lengthParam === "7" || lengthParam === "10" ? lengthParam : null,
  };
}

export function upcomingMonths(locale: Locale, now = new Date()): MonthOption[] {
  const cursor = new Date(now.getFullYear(), now.getMonth() + 1, 1);
  const formatter = new Intl.DateTimeFormat(locale === "en" ? "en-US" : "es-AR", {
    month: "long",
  });

  return Array.from({length: 15}, () => {
    const month = formatter.format(cursor);
    const option = {
      value: `${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(2, "0")}`,
      label: `${month.charAt(0).toUpperCase()}${month.slice(1)} ${cursor.getFullYear()}`,
    };
    cursor.setMonth(cursor.getMonth() + 1);
    return option;
  });
}
