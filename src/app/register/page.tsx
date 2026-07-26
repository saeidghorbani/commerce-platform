"use client";

import { Input } from "@/shared/components/ui/input";
import { ChangeEvent, SubmitEvent, useState } from "react";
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

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    // const formData = new FormData(e.currentTarget);
    // console.log({ e, formData, email: formData.get("email"), form });
  };

  const handleFormChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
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

            <Input
              name="email"
              value={form.email}
              onChange={handleFormChange}
              placeholder="Email..."
            />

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

            <Button type="submit" className="w-full mt-5">
              Create Account
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
