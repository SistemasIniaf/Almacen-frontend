"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { UsuarioForm } from "./components/UsuarioForm";

export default function UsuariosPage() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Nuevo usuario</Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Crear nuevo usuario</DialogTitle>
          <DialogDescription>
            Make changes to your profile here. Click save when you&apos;re done.
          </DialogDescription>
        </DialogHeader>

        <UsuarioForm />
      </DialogContent>
    </Dialog>
  );
}
