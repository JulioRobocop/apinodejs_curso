import { z } from "zod";

export const productCreateSchema = z.object({
    name: z.string().min(3, "O nome deve ao menos 3 caracteres").max(80, "Excedeu o numero maximo de caracteres"),
    price_cents: z.number().int("O preco dever ser inteiro").min(100, "O preco deve ser maior que 100").max(1000000, "Ta rasgando ein fi"),
    published: z.boolean().default(false),
})