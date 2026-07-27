"use client";

import { Input } from "@/shared/components/ui/input";
import { ChangeEvent, SubmitEvent, useState, useTransition } from "react";
import { EyeOffIcon, EyeIcon } from "lucide-react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/shared/components/ui/input-group";
import { Button } from "@/shared/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/shared/components/ui/card";
import { register } from "@/features/authentication/actions/register";
import { RegisterSchema } from "@/features/authentication/validations/register-schema";

export default function RegisterForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState<Record<string, string[]>>({});

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [isPending, startTransition] = useTransition();

  const handleFormChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const { error, data, success } = RegisterSchema.safeParse(form);
    if (!success) {
      setErrors(error.flatten().fieldErrors);
      return;
    }

    startTransition(async () => {
      const response = await register(data);
      if (!response.success) {
        alert("Error Occurred");
        return;
      }

      alert("Account Created Successfully");
    });
  };

  return (
    <div className="h-dvh flex justify-center items-center p-5">
      <Card className="w-full">
        <CardHeader>
          <CardTitle>Create Account</CardTitle>
        </CardHeader>

        <CardContent>
          <form className="space-y-6" onSubmit={handleSubmit}>
            <Input
              name="name"
              value={form.name}
              onChange={handleFormChange}
              placeholder="Name..."
            />
            {errors.name?.map((error) => (
              <p key={error} className="text-sm text-destructive">
                {error}
              </p>
            ))}

            <Input
              name="email"
              value={form.email}
              onChange={handleFormChange}
              placeholder="Email..."
            />
            {errors.email?.map((error) => (
              <p key={error} className="text-sm text-destructive">
                {error}
              </p>
            ))}

            <InputGroup>
              <InputGroupInput
                name="password"
                value={form.password}
                onChange={handleFormChange}
                type={showPassword ? "text" : "password"}
                placeholder="Password..."
              />
              <InputGroupAddon
                align="inline-end"
                onClick={() => setShowPassword((p) => !p)}
              >
                {showPassword ? <EyeOffIcon /> : <EyeIcon />}
              </InputGroupAddon>
            </InputGroup>
            {errors.password?.map((error) => (
              <p key={error} className="text-sm text-destructive">
                {error}
              </p>
            ))}

            <InputGroup>
              <InputGroupInput
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleFormChange}
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm Password..."
              />
              <InputGroupAddon
                align="inline-end"
                onClick={() => setShowConfirmPassword((p) => !p)}
              >
                {showConfirmPassword ? <EyeOffIcon /> : <EyeIcon />}
              </InputGroupAddon>
            </InputGroup>
            {errors.confirmPassword?.map((error) => (
              <p key={error} className="text-sm text-destructive">
                {error}
              </p>
            ))}

            <Button type="submit" className="w-full mt-5" disabled={isPending}>
              {isPending ? "Creating..." : " Create Account"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
