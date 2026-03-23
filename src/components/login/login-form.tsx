import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import Image from "next/image";

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="overflow-hidden p-0">
        <CardContent className="grid p-0 md:grid-cols-2">
          <form className="p-6 md:p-8">
            <FieldGroup>
              <div className="flex flex-col items-center gap-2 text-center">
                <h1 className="text-2xl font-extrabold">SISTEMA DE ALMACEN</h1>
                <p className="text-balance text-muted-foreground">
                  Inicia sesión con tu cuenta.
                </p>
              </div>

              <Field>
                <FieldLabel htmlFor="usuario">Usuario</FieldLabel>
                <Input
                  id="usuario"
                  type="text"
                  placeholder="m@example.com"
                  required
                />
              </Field>

              <Field>
                <div className="flex items-center">
                  <FieldLabel htmlFor="contraseña">Contraseña</FieldLabel>
                  <a
                    href="#"
                    className="ml-auto text-sm underline-offset-2 hover:underline"
                  >
                    ¿Olvidaste tu contraseña?
                  </a>
                </div>
                <Input id="contraseña" type="password" required />
              </Field>

              <Field>
                <Button type="submit">Iniciar sesión</Button>
              </Field>

              <FieldDescription className="text-center">
                ¿No tienes cuenta? <a href="#">Regístrate</a>
              </FieldDescription>
            </FieldGroup>
          </form>

          <div className="relative hidden bg-muted md:block">
            <Image
              src="/assets/banner.png"
              alt="Image"
              fill
              sizes="(max-width: 768px) 0vw, 50vw"
              className="object-cover"
              priority
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
