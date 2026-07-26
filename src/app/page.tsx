import { Button } from "@/shared/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-svh items-center justify-center">
      <Link href="/register">
        <Button>Go To Register Page</Button>
      </Link>
    </main>
  );
}
