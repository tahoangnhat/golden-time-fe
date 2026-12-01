import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/business/support")({
  beforeLoad: () => {
    throw redirect({ to: "/business/dashboard" });
  },
});
