"use client";
import { RegisterLink, LoginLink } from "@kinde-oss/kinde-auth-nextjs/components";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type Category = "All" | "Drinks" | "Pastries";

interface MenuItem {
  name: string;
  category: Exclude<Category, "All">;
  tag: string;
  variant: "default" | "secondary" | "outline";
  description: string;
  price: string;
  image: string;
}

const HERO_POUROVER_IMAGE =
  "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80";

const MENU_ITEMS: MenuItem[] = [
  // Drinks (7)
  {
    name: "Caramel Velvet Latte",
    category: "Drinks",
    tag: "Bestseller",
    variant: "default",
    description:
      "Double-shot house espresso folded into silky steamed milk with slow-cooked amber caramel.",
    price: "₱145",
    image:
      "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Spiced Ube Cold Brew",
    category: "Drinks",
    tag: "House Special",
    variant: "secondary",
    description:
      "18-hour steeped single-origin cold brew topped with lightly whipped purple yam cream.",
    price: "₱160",
    image:
      "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Toasted Hazelnut Cortado",
    category: "Drinks",
    tag: "Hot",
    variant: "outline",
    description:
      "Equal parts rich espresso and warm micro-foam infused with roasted hazelnut.",
    price: "₱130",
    image:
      "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Honey Citrus Espresso Tonic",
    category: "Drinks",
    tag: "Iced",
    variant: "secondary",
    description:
      "Bright floral espresso poured over chilled tonic water, wildflower honey, and orange peel.",
    price: "₱155",
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Batangas Kapeng Barako Brew",
    category: "Drinks",
    tag: "Pinoy Classic",
    variant: "default",
    description:
      "Bold, aromatic Liberica coffee brewed rich and strong with a smoky, spiced finish.",
    price: "₱135",
    image:
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Tsokolate Eh & Oat Mocha",
    category: "Drinks",
    tag: "Pinoy Classic",
    variant: "secondary",
    description:
      "Thick, velvety tablea cacao whisked warm with a shot of espresso and creamy oat milk.",
    price: "₱165",
    image:
      "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Buko Pandan Iced Latte",
    category: "Drinks",
    tag: "Island Twist",
    variant: "outline",
    description:
      "Fragrant pandan-infused milk and young coconut notes layered over smooth house espresso.",
    price: "₱160",
    image:
      "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=800&q=80",
  },

  // Pastries (5)
  {
    name: "Brown Butter Croissant",
    category: "Pastries",
    tag: "Fresh Baked",
    variant: "outline",
    description:
      "Flaky, 27-layer laminated pastry brushed with caramelized brown butter every morning.",
    price: "₱115",
    image:
      "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Ube Halaya Cheese Ensaymada",
    category: "Pastries",
    tag: "Pinoy Classic",
    variant: "default",
    description:
      "Soft brioche swirl crowned with sweet ube jam, salted buttercream, and grated cheddar.",
    price: "₱125",
    image:
      "https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Bibingka Butter Loaf",
    category: "Pastries",
    tag: "Pinoy Classic",
    variant: "secondary",
    description:
      "Tender coconut-rice inspired loaf cake baked with toasted coconut and salted egg warmth.",
    price: "₱120",
    image:
      "https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Pandesal Brioche Cinnamon Roll",
    category: "Pastries",
    tag: "Fresh Baked",
    variant: "outline",
    description:
      "Crumb-dusted golden roll swirled with warm cinnamon sugar and vanilla glaze.",
    price: "₱110",
    image:
      "https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Salted Caramel Custard Tart",
    category: "Pastries",
    tag: "Bestseller",
    variant: "default",
    description:
      "Crisp shortcrust shell filled with silky leche-flan style custard and sea-salt caramel.",
    price: "₱135",
    image:
      "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=800&q=80",
  },
];

const SIGN_RIBBON_ITEMS = [
  "OPEN DAILY IN TAPUAC, DAGUPAN",
  "KAPENG BARAKO & TSOKOLATE EH",
  "UBE ENSAYMADA & BIBINGKA LOAF",
  "FREE OAT & SOY MILK SWAPS",
  "FRESH CROISSANTS AT SUNRISE",
  "COZY STUDY OUTLETS & FIBER WI-FI",
];

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("All");
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [nightMode, setNightMode] = useState(false);
  const [cursor, setCursor] = useState({ x: -300, y: -300 });

  useEffect(() => {
    function handleMouseMove(e: MouseEvent) {
      setCursor({ x: e.clientX, y: e.clientY });
    }

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", nightMode);
    document.body.classList.toggle("dark", nightMode);
  }, [nightMode]);

  const filteredItems =
    selectedCategory === "All"
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === selectedCategory);

  const totalTray = Object.values(counts).reduce((a, b) => a + b, 0);

  function addItem(name: string) {
    setCounts((prev) => ({ ...prev, [name]: (prev[name] ?? 0) + 1 }));
  }

  return (
    <div
      className={`${
        nightMode ? "dark" : ""
      } relative min-h-screen overflow-x-hidden bg-background text-foreground transition-colors duration-500`}
    >
      {/* Mouse-Following Cozy Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-0 h-80 w-80 rounded-full bg-secondary/25 blur-3xl transition-transform duration-500 ease-out"
        style={{
          transform: `translate3d(${cursor.x}px, ${cursor.y}px, 0) translate(-50%, -50%)`,
        }}
      />

      {/* Moving Background Orbs & Floating Accents */}
      <div
        aria-hidden="true"
        className="animate-drift-slow pointer-events-none fixed -top-28 -left-28 z-0 h-96 w-96 rounded-full bg-secondary/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="animate-drift-reverse pointer-events-none fixed top-1/3 -right-28 z-0 h-96 w-96 rounded-full bg-accent/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="animate-drift-slow pointer-events-none fixed bottom-16 left-1/4 z-0 h-64 w-64 rounded-full bg-primary/10 blur-3xl"
      />

      {/* Subtle Floating Roast Dots Around the Screen */}
      <div
        aria-hidden="true"
        className="animate-float pointer-events-none fixed top-28 right-[14%] z-0 h-3 w-3 rounded-full bg-accent/40"
      />
      <div
        aria-hidden="true"
        className="animate-drift-reverse pointer-events-none fixed top-[58%] left-[8%] z-0 h-4 w-4 rounded-full border border-primary/25 bg-secondary/30"
      />
      <div
        aria-hidden="true"
        className="animate-drift-slow pointer-events-none fixed bottom-28 right-[22%] z-0 h-2.5 w-2.5 rounded-full bg-primary/30"
      />

      {/* Floating Café Signs with Text Drifting Around the Screen */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div className="animate-sign-sway absolute top-32 left-[4%] hidden rounded-lg border border-primary/20 bg-card/85 px-3 py-1.5 text-[11px] font-semibold tracking-wider text-primary/80 shadow-xs backdrop-blur-xs lg:block">
          ✦ FRESH ROAST DAILY
        </div>

        <div className="animate-drift-slow absolute top-[44%] right-[3%] hidden rounded-lg border border-accent/30 bg-card/85 px-3 py-1.5 text-[11px] font-semibold tracking-wider text-accent shadow-xs backdrop-blur-xs xl:block">
          ☕ TAPUAC ROASTERY
        </div>

        <div className="animate-drift-reverse absolute bottom-32 left-[5%] hidden rounded-lg border border-secondary/50 bg-secondary/25 px-3 py-1.5 text-[11px] font-semibold tracking-wider text-foreground/80 shadow-xs backdrop-blur-xs lg:block">
          🥐 UBE & WARM PASTRIES
        </div>

        <div className="animate-sign-sway absolute bottom-20 right-[5%] hidden rounded-lg border border-primary/20 bg-card/85 px-3 py-1.5 text-[11px] font-semibold tracking-wider text-primary/80 shadow-xs backdrop-blur-xs xl:block">
          ✦ LATE STUDY VIBES
        </div>

        {/* Top-Left Roasted Coffee Bean */}
        <svg
          viewBox="0 0 64 64"
          className="animate-drift-slow absolute top-24 left-[18%] h-11 w-11 text-primary/15"
          fill="currentColor"
        >
          <ellipse
            cx="32"
            cy="32"
            rx="18"
            ry="26"
            transform="rotate(-24 32 32)"
          />
          <path
            d="M24 10 C34 24, 30 40, 40 54"
            fill="none"
            stroke="var(--background)"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </svg>

        {/* Top-Right Steaming Coffee Cup Silhouette */}
        <svg
          viewBox="0 0 80 80"
          className="animate-float absolute top-24 right-[7%] h-20 w-20 text-accent/20"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M18 34 H54 V50 C54 60 46 66 36 66 C26 66 18 60 18 50 Z" />
          <path d="M54 38 H61 C65 38 68 41 68 45 C68 49 65 52 61 52 H54" />
          <path d="M14 68 H58" />
          <path className="animate-steam-1" d="M28 24 C26 19, 30 15, 28 10" />
          <path className="animate-steam-2" d="M36 22 C34 17, 38 13, 36 8" />
          <path className="animate-steam-3" d="M44 24 C42 19, 46 15, 44 10" />
        </svg>

        {/* Mid-Left Subtle Coffee Cup Stain Ring */}
        <svg
          viewBox="0 0 120 120"
          className="animate-spin-slow absolute top-[48%] -left-8 h-44 w-44 text-accent/15"
          fill="none"
          stroke="currentColor"
        >
          <circle
            cx="60"
            cy="60"
            r="46"
            strokeWidth="3"
            strokeDasharray="18 6 40 8"
          />
          <circle cx="60" cy="60" r="41" strokeWidth="1.2" opacity="0.6" />
        </svg>

        {/* Mid-Right Tumbling Coffee Bean */}
        <svg
          viewBox="0 0 64 64"
          className="animate-drift-reverse absolute top-[62%] right-[10%] h-14 w-14 text-secondary/45"
          fill="currentColor"
        >
          <ellipse
            cx="32"
            cy="32"
            rx="17"
            ry="25"
            transform="rotate(32 32 32)"
          />
          <path
            d="M42 11 C31 24, 33 40, 22 53"
            fill="none"
            stroke="var(--background)"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Top Navigation (Always Pinned to Top) */}
      <header className="fixed top-0 right-0 left-0 z-40 border-b bg-background/90 backdrop-blur-md transition-colors duration-500">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-4">
          <a
            href="#"
            className="flex shrink-0 items-center gap-2 text-xl font-bold tracking-tight transition-opacity hover:opacity-80"
          >
            <span>Le café</span>
            <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-secondary" />
          </a>

          <nav className="hidden gap-7 text-sm text-muted-foreground md:flex">
            {[
              { label: "Menu", href: "#menu" },
              { label: "Our Craft", href: "#about" },
              { label: "Visit Us", href: "#visit" },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 transition-colors hover:text-foreground after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-primary after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right-Edge Controls */}
          <div className="ml-auto flex shrink-0 items-center gap-2">
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => setNightMode((prev) => !prev)}
              className="transition-transform duration-200 hover:-translate-y-0.5 active:scale-95"
            >
              {nightMode ? "Day Mode" : "Night Mode"}
            </Button>

            <a href="#menu">
              <Button
                size="sm"
                className="gap-2 transition-transform duration-200 hover:-translate-y-0.5 active:scale-95"
              >
                <span>Order Ahead</span>
                {totalTray > 0 && (
                  <span className="animate-pop inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-secondary px-1.5 text-xs font-bold text-secondary-foreground">
                    {totalTray}
                  </span>
                )}
              </Button>
            </a>

            <LoginLink className="inline-flex h-8 cursor-pointer items-center justify-center rounded-md border border-input bg-background px-3 text-xs font-medium text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:bg-muted active:scale-95">
              Sign in
            </LoginLink>

            <RegisterLink className="inline-flex h-8 cursor-pointer items-center justify-center rounded-md bg-secondary px-3 text-xs font-medium text-secondary-foreground transition-all duration-200 hover:-translate-y-0.5 hover:opacity-90 active:scale-95">
              Sign up
            </RegisterLink>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-5xl px-6 pt-20">
        {/* Hero Section */}
        <section className="grid grid-cols-1 items-center gap-10 py-16 md:grid-cols-2 md:py-24">
          <div className="space-y-5">
            <div className="animate-fade-up">
              <Badge variant="secondary" className="px-3 py-1 shadow-xs">
                Small-Batch Roastery & Café
              </Badge>
            </div>

            <h1 className="animate-fade-up-delay-1 text-4xl font-bold tracking-tight sm:text-5xl">
              Slow-roasted warmth in every quiet cup.
            </h1>

            <p className="animate-fade-up-delay-2 text-base leading-relaxed text-muted-foreground">
              At Le café, we roast ethically sourced beans in small weekly
              batches and pair them with hand-laminated pastries and Filipino
              favorites crafted fresh before sunrise.
            </p>

            <div className="animate-fade-up-delay-2 flex flex-wrap gap-3 pt-2">
              <a href="#menu">
                <Button
                  size="lg"
                  className="transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:scale-95"
                >
                  Explore Menu
                </Button>
              </a>
              <a href="#visit">
                <Button
                  size="lg"
                  variant="secondary"
                  className="transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:scale-95"
                >
                  Find the Shop
                </Button>
              </a>
            </div>
          </div>

          {/* Floating Roaster's Pick Card with Rising Steam Wisps + Shimmer */}
          <div className="animate-fade-up-delay-1 relative pt-4">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 right-12 flex gap-2.5"
            >
              <span className="animate-steam-1 h-6 w-1 rounded-full bg-accent/50 blur-[1px]" />
              <span className="animate-steam-2 h-8 w-1 rounded-full bg-secondary/70 blur-[1px]" />
              <span className="animate-steam-3 h-5 w-1 rounded-full bg-primary/40 blur-[1px]" />
            </div>

            <Card className="animate-float relative overflow-hidden border-2 border-primary/15 bg-card p-0 shadow-md transition-shadow duration-300 hover:shadow-xl">
              <div
                aria-hidden="true"
                className="animate-shimmer pointer-events-none absolute inset-y-0 left-0 z-10 w-1/3 bg-gradient-to-r from-transparent via-secondary/20 to-transparent"
              />
              <div className="h-44 w-full overflow-hidden border-b bg-muted">
                <img
                  src={HERO_POUROVER_IMAGE}
                  alt="Twilight Reserve Pour-Over coffee"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              <CardHeader className="pt-5">
                <div className="flex items-center justify-between">
                  <Badge>Roaster&apos;s Pick</Badge>
                  <span className="text-xs font-medium text-muted-foreground">
                    Batch #42 • Medium Roast
                  </span>
                </div>
                <CardTitle className="pt-2 text-2xl">
                  Twilight Reserve Pour-Over
                </CardTitle>
                <CardDescription>
                  Tasting notes of dark plum, toasted cacao, and warm peach blossom.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex justify-between rounded-lg bg-muted p-3 transition-colors duration-200 hover:bg-muted/80">
                  <span className="text-muted-foreground">Origin</span>
                  <span className="font-medium">Benguet & Ethiopia Blend</span>
                </div>
                <div className="flex justify-between rounded-lg bg-muted p-3 transition-colors duration-200 hover:bg-muted/80">
                  <span className="text-muted-foreground">Brew Method</span>
                  <span className="font-medium">V60 Hand Pour (3 mins)</span>
                </div>
              </CardContent>
              <CardFooter className="flex items-center justify-between border-t py-4">
                <span className="text-lg font-bold">₱165 / cup</span>
                <a href="#menu">
                  <Button
                    size="sm"
                    variant="outline"
                    className="transition-transform duration-200 hover:-translate-y-0.5 active:scale-95"
                  >
                    See Full Menu
                  </Button>
                </a>
              </CardFooter>
            </Card>
          </div>
        </section>

        {/* Moving Café Signboard Ribbon */}
        <div className="mb-10 overflow-hidden rounded-xl border bg-card/90 py-3 shadow-2xs backdrop-blur-xs">
          <div className="animate-marquee gap-8">
            {[...SIGN_RIBBON_ITEMS, ...SIGN_RIBBON_ITEMS].map((text, idx) => (
              <span
                key={`${text}-${idx}`}
                className="flex shrink-0 items-center gap-3 text-xs font-semibold tracking-wider text-muted-foreground"
              >
                <span className="text-accent">✦</span>
                <span>{text}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Featured Menu Section */}
        <section id="menu" className="scroll-mt-24 border-t py-16">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-medium text-accent">Crafted Daily</p>
              <h2 className="text-3xl font-bold tracking-tight">
                Signature Drinks & Pastries
              </h2>
            </div>
            <p className="max-w-md text-sm text-muted-foreground">
              Available hot or iced, with complimentary oat or soy milk
              substitutions on any espresso beverage.
            </p>
          </div>

          <div className="mb-8 flex flex-wrap gap-2">
            {(["All", "Drinks", "Pastries"] as Category[]).map((cat) => (
              <Button
                key={cat}
                type="button"
                size="sm"
                variant={selectedCategory === cat ? "default" : "outline"}
                onClick={() => setSelectedCategory(cat)}
                className="transition-transform duration-200 hover:-translate-y-0.5 active:scale-95"
              >
                {cat}
              </Button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {filteredItems.map((item) => {
              const count = counts[item.name] ?? 0;
              return (
                <Card
                  key={item.name}
                  className="group flex flex-col justify-between overflow-hidden bg-card p-0 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-lg"
                >
                  <div>
                    <div className="h-40 w-full overflow-hidden border-b bg-muted">
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <CardHeader className="pt-5">
                      <div className="flex items-start justify-between gap-2">
                        <CardTitle className="text-lg transition-colors duration-200 group-hover:text-primary">
                          {item.name}
                        </CardTitle>
                        <Badge
                          variant={item.variant}
                          className="shrink-0 transition-transform duration-200 group-hover:scale-105"
                        >
                          {item.tag}
                        </Badge>
                      </div>
                      <CardDescription className="pt-1.5 leading-relaxed">
                        {item.description}
                      </CardDescription>
                    </CardHeader>
                  </div>
                  <CardFooter className="flex items-center justify-between border-t py-4">
                    <span className="font-semibold">{item.price}</span>
                    <Button
                      type="button"
                      size="sm"
                      variant="secondary"
                      onClick={() => addItem(item.name)}
                      className="transition-all duration-200 group-hover:bg-primary group-hover:text-primary-foreground active:scale-95"
                    >
                      <span>{count > 0 ? `Added (${count})` : "Add to Order"}</span>
                      <span className="ml-1 inline-block transition-transform duration-200 group-hover:translate-x-1">
                        →
                      </span>
                    </Button>
                  </CardFooter>
                </Card>
              );
            })}
          </div>
        </section>

        {/* About & Visit Section */}
        <section
          id="about"
          className="grid scroll-mt-24 grid-cols-1 gap-8 border-t py-16 md:grid-cols-2"
        >
          <div className="space-y-4">
            <p className="text-sm font-medium text-accent">Our Craft</p>
            <h2 className="text-3xl font-bold tracking-tight">
              Built for slow mornings and late study sessions.
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              We started Le café with a simple goal: pair specialty-grade local
              beans with a calm, unhurried space. Every shot is dialed in by
              weight, and every table has power outlets and warm lighting.
            </p>
            <div className="grid grid-cols-3 gap-4 pt-4">
              {[
                { stat: "100%", label: "Arabica Beans" },
                { stat: "48 hrs", label: "Fresh Roast Window" },
                { stat: "Free", label: "Fiber Wi-Fi" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-lg border bg-card p-4 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-md"
                >
                  <p className="text-2xl font-bold text-primary">{item.stat}</p>
                  <p className="text-xs text-muted-foreground">{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          <Card
            id="visit"
            className="scroll-mt-24 bg-card transition-all duration-300 hover:border-primary/30 hover:shadow-lg"
          >
            <CardHeader>
              <CardTitle>Visit Le café</CardTitle>
              <CardDescription>
                Drop by for dine-in, takeaway, or fresh whole-bean bags.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div>
                <p className="font-semibold">Address</p>
                <p className="text-muted-foreground">
                  Tapuac District, Dagupan City
                </p>
              </div>
              <div>
                <p className="font-semibold">Opening Hours</p>
                <p className="text-muted-foreground">
                  Monday – Friday: 6:00 AM – 9:00 PM
                </p>
                <p className="text-muted-foreground">
                  Saturday – Sunday: 8:00 AM – 10:00 PM
                </p>
              </div>
              <div>
                <p className="font-semibold">Contact</p>
                <p className="text-muted-foreground">hello@lecafe.example.com</p>
              </div>
            </CardContent>
            <CardFooter>
              <a href="#menu" className="w-full">
                <Button
                  className="w-full transition-transform duration-200 hover:-translate-y-0.5 active:scale-95"
                  variant="outline"
                >
                  Browse Today&apos;s Menu
                </Button>
              </a>
            </CardFooter>
          </Card>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 text-sm text-muted-foreground sm:flex-row">
          <p className="font-semibold text-foreground">Le café</p>
          <p>© 2026 Le café Roasters. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}