import { Button, Container, Label } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center bg-white">
      <Container className="py-24">
        <Label rule={false}>Error 404</Label>
        <h1 className="display display-1 mt-7 max-w-3xl">We could not find that page.</h1>
        <p className="mt-7 max-w-xl text-[19px] leading-relaxed text-ink-soft">
          It may have moved, or the address may be mistyped. The home page is a
          good place to start again.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="/">Back to home</Button>
          <Button href="/company/contact" variant="secondary">
            Contact us
          </Button>
        </div>
      </Container>
    </div>
  );
}
