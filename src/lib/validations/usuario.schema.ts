import { z } from "zod";

export const rolEnum = [
  "admin",
  "almacen",
  "solicitador",
  "aprobador",
  "auditor",
] as const;

export const usuarioSchema = z.object({
  name: z
    .string()
    .min(1, "El nombre es requerido")
    .min(3, "El nombre debe tener al menos 3 caracteres")
    .max(100, "El nombre no puede superar los 100 caracteres"),

  username: z
    .string()
    .min(1, "El usuario es requerido")
    .min(3, "El usuario debe tener al menos 3 caracteres")
    .max(50, "El usuario no puede superar los 50 caracteres")
    .regex(/^[a-zA-Z0-9_.]+$/, "Solo letras, números, punto y guión bajo"),

  password: z
    .string()
    .min(1, "La contraseña es requerida")
    .min(8, "La contraseña debe tener al menos 8 caracteres")
    .max(100, "La contraseña no puede superar los 100 caracteres")
    .regex(/[A-Z]/, "Debe contener al menos una mayúscula")
    .regex(/[0-9]/, "Debe contener al menos un número"),

  rol: z.enum(rolEnum, {
    error: () => ({ message: "Selecciona un rol válido" }),
  }),

  state: z.boolean().default(true),
});

export type UsuarioFormInput = z.input<typeof usuarioSchema>;
export type UsuarioFormOutput = z.infer<typeof usuarioSchema>;

export type Rol = (typeof rolEnum)[number];
