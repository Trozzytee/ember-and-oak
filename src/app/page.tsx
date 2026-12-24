import ReservationForm from "@/components/ReservationForm";
import MobileMenu from "@/components/MobileMenu";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Flame,
  MapPin,
  Menu as MenuIcon,
  Clock3,
} from "lucide-react";

const dishes = [
  {
    number: "01",
    name: "Fire-Roasted Ribeye",
    description: "28-day aged beef, smoked garlic butter, rosemary.",
    price: "£32",
    image: "/images/ribeye.jpg",
    imageAlt: "Grilled ribeye steak with rosemary and garlic butter",
  },
  {
    number: "02",
    name: "Charred Heritage Carrots",
    description: "Whipped feta, toasted hazelnuts, wild honey.",
    price: "£14",
    image: "/images/carrots.jpg",
    imageAlt: "Charred heritage carrots with whipped feta and herbs",
  },
  {
    number: "03",
    name: "Slow-Cooked Short Rib",
    description: "Red wine jus, crispy shallots, seasonal greens.",
    price: "£27",
    image: "/images/short-rib.jpg",
    imageAlt: "Slow-cooked beef short rib with red wine jus",
  },
];

export default function Home() {
  return (
    <main id="top" className="overflow-hidden">
      {/* Navigation */}
      <header className="absolute left-0 top-0 z-20 w-full border-b border-white/15">
        <div className="section-shell flex h-24 items-center justify-between">
          <a href="#" className="group">
            <div className="font-editorial text-2xl tracking-[.12em]">
              EMBER <span className="text-[#c47c50]">&</span> OAK
            </div>
            <div className="mt-1 text-[8px] tracking-[.36em] text-[#b7aa98]">
              CONTEMPORARY FIRE-LED DINING
            </div>
          </a>

          <nav className="hidden items-center gap-10 md:flex">
            <a href="#story" className="text-[10px] uppercase tracking-[.17em] text-white/75 hover:text-[#d99b71]">
              Our Story
            </a>
            <a href="#menu" className="text-[10px] uppercase tracking-[.17em] text-white/75 hover:text-[#d99b71]">
              Menu
            </a>
            <a href="#experience" className="text-[10px] uppercase tracking-[.17em] text-white/75 hover:text-[#d99b71]">
              Experience
            </a>
          </nav>

          <a href="#reservations" className="copper-button hidden sm:inline-flex">
            Reserve a table <ArrowUpRight size={14} />
          </a>

         <MobileMenu />
        </div>
      </header>

      {/* Hero */}
      <section
        className="relative flex min-h-[760px] items-center bg-cover bg-center sm:min-h-[850px]"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=2200&q=90')",
        }}
      >
        <div className="image-overlay absolute inset-0" />

        <div className="section-shell relative z-10 pt-24">
          <div className="eyebrow mb-8 flex items-center gap-3">
            <span className="h-px w-10 bg-[#c47c50]" />
            A different kind of dining
          </div>

          <h1 className="font-editorial max-w-4xl text-6xl leading-[.98] tracking-[-.045em] sm:text-8xl lg:text-[112px]">
            Fire brings
            <br />
            people <span className="italic text-[#d49468]">together.</span>
          </h1>

          <p className="mt-9 max-w-md text-sm leading-7 text-white/70">
            Honest ingredients. Open flames. Thoughtful cooking.
            A place to slow down, share something special and
            enjoy the moment.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#menu" className="copper-button">
              Explore our menu <ArrowUpRight size={15} />
            </a>
            <a href="#story" className="outline-button">
              Discover our story
            </a>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-[9px] uppercase tracking-[.25em] text-white/50 md:flex">
          Scroll to discover
          <ArrowDown size={15} />
        </div>

        <div className="absolute bottom-10 right-8 hidden text-right text-[9px] uppercase leading-6 tracking-[.2em] text-white/60 md:block">
          Manchester
          <br />
          England
        </div>
      </section>

      {/* Story */}
      <section
        id="story"
        className="section-shell grid gap-14 py-28 lg:grid-cols-2 lg:items-center lg:gap-24"
      >
        <div className="relative">
          <div
            className="aspect-[4/5] bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1558030006-450675393462?w=1100&q=85')",
            }}
          />

          <div className="absolute -bottom-5 -right-5 border border-[#c47c50]/50 bg-[#171512] px-7 py-6">
            <Flame className="mb-3 text-[#c47c50]" size={24} />
            <div className="font-editorial text-2xl">Made by fire.</div>
            <div className="mt-1 text-[9px] tracking-[.2em] text-[#a49b8d]">
              ROOTED IN CRAFT
            </div>
          </div>
        </div>

        <div className="py-5">
          <div className="eyebrow">Our philosophy</div>

          <h2 className="font-editorial mt-7 text-5xl leading-[1.08] sm:text-6xl">
            Good food.
            <br />
            Honest fire.
            <br />
            <span className="italic text-[#c47c50]">Lasting memories.</span>
          </h2>

          <p className="mt-8 text-sm leading-8 text-[#a49b8d]">
            At EMBER & OAK, we believe the best meals are built around
            more than what's on the plate. They're about the people
            around the table, the stories shared and the moments
            that stay with you.
          </p>

          <p className="mt-5 text-sm leading-8 text-[#a49b8d]">
            Inspired by the simplicity of cooking over fire, our
            kitchen celebrates seasonal produce, carefully sourced
            ingredients and the beauty of doing things properly.
          </p>

          <a
            href="#experience"
            className="mt-9 inline-flex items-center gap-3 border-b border-[#c47c50] pb-3 text-[10px] uppercase tracking-[.2em] text-[#d49468]"
          >
            The EMBER & OAK experience <ArrowRight size={15} />
          </a>
        </div>
      </section>

      {/* Menu */}
      <section id="menu" className="bg-[#211e19] py-28">
        <div className="section-shell">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <div className="eyebrow">From our kitchen</div>
              <h2 className="font-editorial mt-5 text-5xl sm:text-6xl">
                Made to be <span className="italic text-[#c47c50]">shared.</span>
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-[#a49b8d]">
              Seasonal ingredients, considered combinations and
              flavours shaped by fire.
            </p>
          </div>

          <div className="mt-14 grid gap-7 md:grid-cols-3">
            {dishes.map((dish) => (
              <article key={dish.number} className="menu-card group">
                <div className="relative aspect-[4/5] overflow-hidden bg-[#171512]">
                  <div
                    role="img"
                    aria-label={dish.imageAlt}
                    className="menu-image absolute inset-0 bg-cover bg-center"
                    style={{
  backgroundImage: `url('${dish.image}')`,
  backgroundSize: dish.number === "03" ? "110%" : "cover",
  backgroundPosition: dish.number === "03" ? "right center" : "center",
}}
                  />

                  <span className="absolute left-5 top-5 text-xs tracking-widest text-white">
                    {dish.number}
                  </span>
                </div>

                <div className="mt-6 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-editorial text-2xl">
                      {dish.name}
                    </h3>

                    <p className="mt-3 max-w-[260px] text-xs leading-6 text-[#a49b8d]">
                      {dish.description}
                    </p>
                  </div>

                  <span className="text-sm text-[#d49468]">
                    {dish.price}
                  </span>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-12 text-center text-[10px] tracking-[.14em] text-[#80776b]">
            SAMPLE MENU FOR THIS CONCEPT · SUBJECT TO SEASONAL CHANGE
          </p>
        </div>
      </section>

      {/* Experience */}
      <section
        id="experience"
        className="relative flex min-h-[650px] items-center overflow-hidden bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=2200&q=90')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#100e0c]/85 via-[#100e0c]/55 to-[#100e0c]/20" />

        <div className="section-shell relative z-10 py-28">
          <div className="max-w-2xl">
            <div className="eyebrow flex items-center gap-3">
              <span className="h-px w-10 bg-[#c47c50]" />
              An invitation to slow down
            </div>

            <h2 className="font-editorial mt-8 text-5xl leading-[1.08] sm:text-7xl lg:text-8xl">
              More than a meal.
              <br />
              <span className="italic text-[#d49468]">
                An experience.
              </span>
            </h2>

            <p className="mt-8 max-w-lg text-sm leading-8 text-white/75">
              Warm hospitality, a considered atmosphere and food
              worth gathering for. Come as you are. Stay a little longer.
            </p>

            <a href="#reservations" className="copper-button mt-10">
              Join us at the table <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        <div className="absolute bottom-8 right-8 z-10 hidden text-right text-[9px] uppercase tracking-[.2em] text-white/65 sm:block">
          Crafted around the table
          <br />
          Inspired by the fire
        </div>
      </section>

      {/* Reservations */}
     
      {/* Reservations */}
      <section
        id="reservations"
        className="section-shell grid gap-12 py-28 lg:grid-cols-[0.8fr_1.2fr] lg:items-center"
      >
        <div>
          <div className="eyebrow">Your table awaits</div>

          <h2 className="font-editorial mt-6 text-5xl leading-tight sm:text-6xl">
            Make time for
            <br />
            <span className="italic text-[#c47c50]">
              something good.
            </span>
          </h2>

          <p className="mt-7 max-w-md text-sm leading-7 text-[#a49b8d]">
            Planning an evening out, a celebration or simply
            a meal worth remembering? We'd love to welcome you.
          </p>

          <div className="mt-10 space-y-7">
            <div className="flex gap-4">
              <MapPin className="shrink-0 text-[#c47c50]" size={20} />
              <div>
                <div className="text-sm">
                  Manchester, United Kingdom
                </div>
                <div className="mt-1 text-xs text-[#80776b]">
                  Fictional restaurant location
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <Clock3 className="shrink-0 text-[#c47c50]" size={20} />
              <div>
                <div className="text-sm">Opening hours</div>
                <div className="mt-1 text-xs leading-6 text-[#80776b]">
                  Tuesday – Sunday · 12:00 – 22:00
                  <br />
                  Monday · Closed
                </div>
              </div>
            </div>
          </div>
        </div>

        <ReservationForm />
      </section>


      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#211e19]">
        <div className="section-shell flex flex-col justify-between gap-10 py-12 sm:flex-row sm:items-end">
          <div>
            <div className="font-editorial text-3xl tracking-[.12em]">
              EMBER <span className="text-[#c47c50]">&</span> OAK
            </div>

            <p className="mt-3 text-[9px] tracking-[.2em] text-[#80776b]">
              CONTEMPORARY FIRE-LED DINING
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-7 text-[10px] uppercase tracking-[.15em] text-[#a49b8d]">
            <a href="#story" className="hover:text-[#d49468]">
              Our Story
            </a>
            <a href="#menu" className="hover:text-[#d49468]">
              Menu
            </a>
            <a href="#reservations" className="hover:text-[#d49468]">
              Reservations
            </a>
            <a href="#top" className="hover:text-[#d49468]">
              Back to top ↑
            </a>
          </div>

          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="text-[10px] uppercase tracking-[.15em] text-[#a49b8d] hover:text-[#d49468]"
          >
            Instagram ↗
          </a>
        </div>

        <div className="section-shell border-t border-white/10 py-6 text-[9px] tracking-[.12em] text-[#80776b]">
          © {new Date().getFullYear()} EMBER & OAK · FICTIONAL BRAND CONCEPT BY TROZZYTEE.
        </div>
      </footer>
    </main>
  );
}
