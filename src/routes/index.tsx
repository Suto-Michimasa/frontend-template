import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/")({
  component: Index,
})

function Index() {
  return (
    <div>
      <h1 className="text-2xl font-bold">Frontend Template</h1>
      <p className="mt-2">React + TanStack Router + Tailwind CSS + shadcn/ui</p>
    </div>
  )
}
