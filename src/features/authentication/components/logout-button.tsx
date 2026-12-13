"use client";

import { Button } from "@/shared/components/ui/button";
import React, { startTransition } from "react";
import { logout } from "../actions/logout";

export default function LogoutButton() {
  const onLogout = () => {
    startTransition(async () => {
      await logout();
    });
  };

  return <Button onClick={onLogout}>Logout</Button>;
}
