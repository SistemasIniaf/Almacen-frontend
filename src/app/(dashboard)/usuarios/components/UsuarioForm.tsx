"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Rol,
  rolEnum,
  usuarioSchema,
  UsuarioFormInput,
  UsuarioFormOutput,
} from "@/lib/validations/usuario.schema";

import { Button } from "@/components/ui/button";
import { FormInput } from "@/components/ui/form/FormInput";
import { FormSelect } from "@/components/ui/form/FormSelect";
import { FieldGroup } from "@/components/ui/field";

const roles = rolEnum.map((rol) => ({
  value: rol,
  label: rol.charAt(0).toUpperCase() + rol.slice(1),
}));

export function UsuarioForm({ onSuccess }: { onSuccess?: () => void }) {
  const { control, handleSubmit, reset } = useForm<UsuarioFormInput>({
    resolver: zodResolver(usuarioSchema),
    defaultValues: {
      name: "",
      username: "",
      password: "",
      rol: "" as Rol,
      state: true,
    },
  });

  function onSubmit(data: UsuarioFormInput) {
    const validated: UsuarioFormOutput = usuarioSchema.parse(data);
    console.log(validated);

    reset();
    onSuccess?.();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <FieldGroup>
        <FormInput name="name" label="Nombre completo" control={control} />
        <FormInput name="username" label="Usuario" control={control} />
        <FormInput
          name="password"
          label="Contraseña"
          control={control}
          type="password"
        />
        <FormSelect
          name="rol"
          control={control}
          label="Rol"
          placeholder="Selecciona un rol"
          options={roles}
        />
      </FieldGroup>

      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={() => reset()}>
          Cancelar
        </Button>
        <Button type="submit">Registrar</Button>
      </div>
    </form>
  );
}
