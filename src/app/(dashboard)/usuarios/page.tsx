"use client";

import z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { FormInput } from "@/components/form/FormInput";
import { FieldGroup } from "@/components/ui/field";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { FormSelect } from "@/components/form/FormSelect";

type Rol = (typeof rolEnum)[number];

const rolEnum = [
  "admin",
  "almacen",
  "solicitador",
  "aprobador",
  "auditor",
] as const;

const roles = [
  { value: "admin", label: "Admin" },
  { value: "almacen", label: "Almacen" },
  { value: "solicitador", label: "Solicitador" },
  { value: "aprobador", label: "Aprobador" },
  { value: "auditor", label: "Auditor" },
];

const testSchema = z.object({
  name: z
    .string()
    .min(1, "El nombre es requerido")
    .min(3, "El nombre debe tener al menos 3 caracteres")
    .max(100, "El nombre no puede superar los 100 caracteres"),

  username: z
    .string()
    .min(1, "El username es requerido")
    .min(3, "El username debe tener al menos 3 caracteres")
    .max(50, "El username no puede superar los 50 caracteres")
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

type TestFormData = z.infer<typeof testSchema>;

export default function UsuariosPage() {
  const { control, handleSubmit, reset, watch } = useForm({
    resolver: zodResolver(testSchema),
    defaultValues: {
      name: "",
      username: "",
      password: "",
      rol: "" as Rol,
      state: true,
    },
  });

  function onSubmit(data: TestFormData) {
    console.log(data);
  }

  return (
    <Dialog>
      <form id="form-rhf-demo" onSubmit={handleSubmit(onSubmit)}>
        <DialogTrigger asChild>
          <Button variant="outline">Nuevo usuario</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle className="font-bold text-indigo-500">
              CREAR NUEVO USUARIO
            </DialogTitle>
          </DialogHeader>
          <FieldGroup>
            <FieldGroup>
              <FormInput
                name="name"
                label="Nombre completo"
                control={control}
              />
              <FormInput name="username" label="Usuario" control={control} />
              <FormInput
                name="password"
                label="Constraseña"
                control={control}
                type="password"
              />
              <FormSelect
                name="rol"
                control={control}
                label="Rol"
                placeholder="Selecciona una opción"
                options={roles}
                id="form-rhf-select-language"
              />
            </FieldGroup>
          </FieldGroup>
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline" onClick={() => reset()}>
                Cancelar
              </Button>
            </DialogClose>
            <Button type="submit" form="form-rhf-demo">
              Registrar
            </Button>
          </DialogFooter>
        </DialogContent>
        <pre>{JSON.stringify(watch(), null, 2)}</pre>
      </form>
    </Dialog>
  );
}
