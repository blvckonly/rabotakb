import { PropsWithChildren } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Smartphone, MapPin, PhoneCall } from "lucide-react";

const nav = [
  { href: "#about", label: "О работе" },
  { href: "#benefits", label: "Почему мы" },
  { href: "#form", label: "Анкета" },
  { href: "#contacts", label: "Контакты" },
];

export function MainLayout({ children }: PropsWithChildren) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur border-b">
      <div className="container flex items-center justify-between h-16">
        <a href="#top" className="flex items-baseline gap-2 font-extrabold tracking-tight">
          <span className="text-[22px] leading-none text-brand-red">Красное</span>
          <span className="text-[22px] leading-none">&</span>
          <span className="text-[22px] leading-none">Белое</span>
        </a>
        <nav className="hidden md:flex items-center gap-6">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="text-sm font-medium text-foreground/80 hover:text-brand-red transition-colors">
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a href="#contacts" className="hidden sm:flex items-center gap-2 text-sm text-foreground/80 hover:text-foreground">
            <PhoneCall className="size-4 text-brand-red" /> <span>Связаться</span>
          </a>
          <Button asChild className="bg-brand-red hover:bg-brand-red/90">
            <a href="#form">Заполнить анкету</a>
          </Button>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer id="contacts" className="border-t bg-background">
      <div className="container py-10 grid gap-8 md:grid-cols-3">
        <div>
          <div className="flex items-baseline gap-2 font-extrabold tracking-tight mb-3">
            <span className="text-[20px] leading-none text-brand-red">Красное</span>
            <span className="text-[20px] leading-none">&</span>
            <span className="text-[20px] leading-none">Белое</span>
          </div>
          <p className="text-sm text-foreground/70 max-w-sm">Работа рядом с домом, стабильность и карьерный рост. Присоединяйся к нашей команде!</p>
        </div>
        <div className="space-y-3">
          <h4 className="font-semibold">Контакты</h4>
          <div className="flex items-center gap-2 text-foreground/80"><PhoneCall className="size-4 text-brand-red"/> <span>+7 (999) 123-45-67</span></div>
          <div className="flex items-center gap-2 text-foreground/80"><MapPin className="size-4 text-brand-red"/> <span>г. Ваш город, ул. Примерная, 1</span></div>
          <div className="flex items-center gap-2 text-foreground/80"><Smartphone className="size-4 text-brand-red"/> <a className="hover:underline" href="#">Мы в VK</a></div>
        </div>
        <div className="md:justify-self-end">
          <Button asChild variant="outline" className="border-brand-red text-brand-red hover:bg-brand-red/10">
            <a href="#form">Заполнить анкету</a>
          </Button>
        </div>
      </div>
      <div className="border-t py-4 text-center text-xs text-foreground/60">© {new Date().getFullYear()} «Красное & Белое». Все права защищены.</div>
    </footer>
  );
}

import { useTheme } from "next-themes";
function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const isDark = theme === "dark";
  return (
    <button
      aria-label="Переключить тему"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="inline-flex h-9 w-9 items-center justify-center rounded-md border bg-card text-foreground hover:bg-accent"
    >
      {isDark ? (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-4"><path d="M21.752 15.002A9.718 9.718 0 0 1 12 21.75a9.75 9.75 0 0 1 0-19.5c.91 0 1.79.126 2.619.362a.75.75 0 0 1 .128 1.39 7.5 7.5 0 0 0 6.005 10.999.75.75 0 0 1 1 1Z"/></svg>
      ) : (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="size-4"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 3v2m0 14v2m9-9h-2M5 12H3m15.364 6.364-1.414-1.414M7.05 7.05 5.636 5.636m12.728 0-1.414 1.414M7.05 16.95l-1.414 1.414M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z"/></svg>
      )}
    </button>
  );
}

export function Section({ id, className, children }: PropsWithChildren<{ id?: string; className?: string }>) {
  return (
    <section id={id} className={cn("scroll-mt-24", className)}>
      {children}
    </section>
  );
}
