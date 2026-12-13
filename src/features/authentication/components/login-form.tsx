"use client";

import { Button } from "@/shared/components/ui/button";
import { Card, CardContent, CardHeader } from "@/shared/components/ui/card";
import { Input } from "@/shared/components/ui/input";
import { login } from "../actions/login";
import { useActionState } from "react";

export default function LoginForm() {
  const initialState = { success: false, message: "" };

  const [state, formAction, isPending] = useActionState(login, initialState);
  console.log({ state });

  return (
    <div className="h-dvh w-dvw flex justify-center align-center p-5">
      <Card className="w-full h-fit">
        <CardHeader>Login to system</CardHeader>
        <CardContent>
          <form className="space-y-6" action={formAction}>
            <Input name="email" placeholder="Email..." required />
            <Input name="password" placeholder="Password..." required />
            <Button disabled={isPending} type="submit" className="w-full">
              Login
            </Button>
          </form>
          <p className="text-red-500 text-2xl">
            {state.message && state.message}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
