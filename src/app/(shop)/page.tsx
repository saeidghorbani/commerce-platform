import LogoutButton from "@/features/authentication/components/logout-button";
import { Button } from "@/shared/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-svh items-center justify-center flex-col gap-4">
      <h1>This is Home Page</h1>
      <Link href="/register">
        <Button>Go To Register Page</Button>
      </Link>

      <Link href="/login">
        <Button>Go To Login Page</Button>
      </Link>

      <LogoutButton />
    </main>
  );
}
