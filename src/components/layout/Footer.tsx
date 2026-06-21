import { Separator } from "@/components/ui/separator"

export function Footer() {
  return (
    <footer className="mt-auto">
      <Separator />

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-6">
        <p className="text-sm text-muted-foreground">
          © 2026 Cnespick
        </p>

        <p className="text-sm text-muted-foreground">
          Tu cine favorito
        </p>
      </div>
    </footer>
  )
}