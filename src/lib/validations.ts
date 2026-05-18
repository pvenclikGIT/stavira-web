import { z } from "zod";

export const contactFormSchema = z.object({
  name: z
    .string()
    .min(2, "Jméno musí mít alespoň 2 znaky")
    .max(100, "Jméno je příliš dlouhé"),
  phone: z
    .string()
    .min(9, "Zadejte platné telefonní číslo")
    .max(20, "Telefonní číslo je příliš dlouhé")
    .regex(/^[+\d\s\-()]+$/, "Neplatný formát telefonního čísla"),
  email: z.string().email("Zadejte platnou e-mailovou adresu").max(200),
  serviceType: z.string().min(1, "Vyberte typ prací"),
  description: z
    .string()
    .min(10, "Popis musí mít alespoň 10 znaků")
    .max(2000, "Popis je příliš dlouhý"),
  consent: z.boolean().refine((val) => val === true, {
    message: "Musíte souhlasit se zpracováním osobních údajů",
  }),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;

export const SERVICE_TYPES = [
  { value: "rekonstrukce-bytu", label: "Rekonstrukce bytu / domu" },
  { value: "klempirstvi", label: "Klempířské práce" },
  { value: "obklady-dlazby", label: "Obklady a dlažby" },
  { value: "stuky-malby", label: "Štuky a malby" },
  { value: "rekonstrukce-zahrady", label: "Rekonstrukce zahrady" },
  { value: "koordinace", label: "Koordinace více řemesel" },
  { value: "jine", label: "Jiné stavební práce" },
] as const;
