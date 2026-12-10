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

const MENU_ITEMS = [
  {
    name: "Caramel Velvet Latte",
    tag: "Bestseller",
    variant: "default" as const,
    description:
      "Double-shot house espresso folded into silky steamed milk with slow-cooked amber caramel.",
    price: "₱145",
  },
  {
    name: "Spiced Ube Cold Brew",
    tag: "House Special",
    variant: "secondary" as const,
    description:
      "18-hour steeped single-origin cold brew topped with lightly whipped purple yam cream.",
    price: "₱160",
  },
  {
    name: "Toasted Hazelnut Cortado",
    tag: "Hot",
    variant: "outline" as const,
    description:
      "Equal parts rich espresso and warm micro-foam infused with roasted hazelnut.",
    price: "₱130",
  },
  {
    name: "Honey Citrus Espresso Tonic",
    tag: "Iced",
    variant: "secondary" as const,
    description:
      "Bright floral espresso poured over chilled tonic water, wildflower honey, and orange peel.",
    price: "₱155",
  },
  {
    name: "Brown Butter Croissant",
    tag: "Fresh Baked",
    variant: "outline" as const,
    description:
      "Flaky, 27-layer laminated pastry brushed with caramelized brown butter every morning.",
    price: "₱115",
  },
  {
    name: "Matcha Espresso Fusion",
    tag: "Signature",
    variant: "default" as const,
    description:
      "Ceremonial-grade Uji matcha layered over cold oat milk and a bold ristretto float.",
    price: "₱170",
  },
   {
    name: "Black coffee",
    tag: "Regular",
    variant: "default" as const,
    description:
      "Smooth, balanced, and freshly brewed for an easy everyday cup. Enjoy it black or with milk and sugar",
    price: "₱65",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top Navigation */}
      <header className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a href="#" className="text-xl font-bold tracking-tight">
            Le café
          </a>

          <nav className="hidden gap-6 text-sm text-muted-foreground md:flex">
            <a href="#menu" className="transition-colors hover:text-foreground">
              Menu
            </a>
            <a href="#about" className="transition-colors hover:text-foreground">
              Our Craft
            </a>
            <a href="#visit" className="transition-colors hover:text-foreground">
              Visit Us
            </a>
          </nav>

          <a href="#menu">
            <Button size="sm">Order Ahead</Button>
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6">
        {/* Hero Section */}
        <section className="grid grid-cols-1 items-center gap-10 py-16 md:grid-cols-2 md:py-24">
          <div className="space-y-5">
            <Badge variant="secondary" className="px-3 py-1">
              Small-Batch Roastery & Café
            </Badge>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Slow-roasted warmth in every quiet cup.
            </h1>
            <p className="text-base leading-relaxed text-muted-foreground">
              At Le café, we roast ethically sourced beans in small weekly
              batches and pair them with hand-laminated pastries crafted fresh
              before sunrise.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a href="#menu">
                <Button size="lg">Check le coffee</Button>
              </a>
              <a href="#visit">
                <Button size="lg" variant="secondary">
                  Find le Shop
                </Button>
              </a>
            </div>
          </div>

          {/* Styled Feature Card Visual */}
          <Card className="border-2 border-primary/15 bg-card shadow-md">
            <CardHeader>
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
              <div className="flex justify-between rounded-lg bg-muted p-3">
                <span className="text-muted-foreground">Origin</span>
                <span className="font-medium">Benguet & Ethiopia Blend</span>
              </div>
              <div className="flex justify-between rounded-lg bg-muted p-3">
                <span className="text-muted-foreground">Brew Method</span>
                <span className="font-medium">V60 Hand Pour (3 mins)</span>
              </div>
            </CardContent>
            <CardFooter className="flex items-center justify-between border-t pt-4">
              <span className="text-lg font-bold">₱165 / cup</span>
              <a href="#menu">
                <Button size="sm" variant="outline">
                  See Full Menu
                </Button>
              </a>
            </CardFooter>
          </Card>
        </section>

        {/* Featured Menu Section */}
        <section id="menu" className="border-t py-16">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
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

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {MENU_ITEMS.map((item) => (
              <Card key={item.name} className="flex flex-col justify-between">
                <CardHeader>
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-lg">{item.name}</CardTitle>
                    <Badge variant={item.variant}>{item.tag}</Badge>
                  </div>
                  <CardDescription className="pt-1.5 leading-relaxed">
                    {item.description}
                  </CardDescription>
                </CardHeader>
                <CardFooter className="flex items-center justify-between border-t pt-4">
                  <span className="font-semibold">{item.price}</span>
                  <Button size="sm" variant="secondary">
                    Add to Order
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </section>

        {/* About & Visit Section */}
        <section
          id="about"
          className="grid grid-cols-1 gap-8 border-t py-16 md:grid-cols-2"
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
              <div className="rounded-lg border bg-card p-4">
                <p className="text-2xl font-bold text-primary">100%</p>
                <p className="text-xs text-muted-foreground">Arabica Beans</p>
              </div>
              <div className="rounded-lg border bg-card p-4">
                <p className="text-2xl font-bold text-primary">48 hrs</p>
                <p className="text-xs text-muted-foreground">Fresh Roast Window</p>
              </div>
              <div className="rounded-lg border bg-card p-4">
                <p className="text-2xl font-bold text-primary">Free</p>
                <p className="text-xs text-muted-foreground">Fiber Wi-Fi</p>
              </div>
            </div>
          </div>

          <Card id="visit" className="bg-card">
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
                  Saturday – Sunday: 5:00 AM – 10:00 PM
                </p>
              </div>
              <div>
                <p className="font-semibold">Contact</p>
                <p className="text-muted-foreground">ti's@lecafe.example.com</p>
              </div>
            </CardContent>
            <CardFooter>
              <a href="#menu" className="w-full">
                <Button className="w-full" variant="outline">
                  Browse Today&apos;s Menu
                </Button>
              </a>
            </CardFooter>
          </Card>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 text-sm text-muted-foreground sm:flex-row">
          <p className="font-semibold text-foreground">Le café</p>
          <p>© 2026 Le café Roasters. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}