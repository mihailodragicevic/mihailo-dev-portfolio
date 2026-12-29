import { BookingApp } from "@/demos/barber-shop/client/BookingApp";
import { DemoBar } from "@/demos/barber-shop/DemoBar";
import { Haircuts } from "@/demos/barber-shop/Haircuts";
import { PLACE } from "@/demos/barber-shop/model/salon";
import { Hours, Prices } from "@/demos/barber-shop/Prices";
import { Pole } from "@/demos/barber-shop/ui";

const APP = "/barber-shop/aplikacija";

/** Dugme vodi do kartice na računaru, a na telefonu otvara aplikaciju preko celog ekrana. */
function Book({ className = "" }: { className?: string }) {
  return (
    <>
      <a href="#zakazi" className={`bs-b bs-cta bs-desk-only ${className}`}>Zakaži termin</a>
      <a href={APP} className={`bs-b bs-cta bs-phone-only ${className}`}>Zakaži termin</a>
    </>
  );
}

export default function BarberShop() {
  return (
    <>
      <DemoBar to="/barber-shop/panel" label="Open the staff panel" short="Staff panel" />
      <div className="bs-site">
        <header className="bs-wrap bs-head">
          <div className="bs-brand">
            <img src="/barber-shop/znak.svg" alt="" width="64" height="64" />
            <span><b>{PLACE.name}</b><span>{PLACE.kind}</span></span>
          </div>
          <nav aria-label="Delovi strane">
            <a href="#cenovnik">Cenovnik</a>
            <a href="#frizure">Frizure</a>
            <a href="#salon">Gde smo</a>
          </nav>
        </header>

        <main>
          <section className="bs-wrap bs-hero">
            <div className="bs-in bs-hero-text">
              <h1>Zauzmi<br />svoju<br />stolicu</h1>
              <p>Izaberi šta radiš, vidi koji su termini slobodni i potvrdi. Bez zvanja i dopisivanja.</p>
              <p className="bs-when">Ponedeljak–petak od 10 do 19h, subota od 9 do 17h</p>
              <a href={APP} className="bs-b bs-cta bs-phone-only">Zakaži termin</a>
            </div>
            <Pole size="big" />
            <div id="zakazi" className="bs-card">
              <BookingApp start="usluge" />
            </div>
          </section>

          <section id="cenovnik" className="bs-prices">
            <div className="bs-wrap">
              <div className="bs-prices-text">
                <h2>Cenovnik</h2>
                <p>Cena brade zavisi od dužine i oblika. Tačnu cenu saznaješ pre početka. Plaća se u salonu.</p>
                <Book className="bs-cta-ink" />
              </div>
              <Prices />
            </div>
          </section>

          <section id="frizure" className="bs-wrap bs-cuts">
            <h2>Iz stolice</h2>
            <Haircuts />
          </section>

          <div id="salon" className="bs-wrap bs-where">
            <div>
              <section>
                <h2>Gde smo</h2>
                <p>{PLACE.address}</p>
                <p className="bs-num">{PLACE.phone}</p>
              </section>
              <section>
                <h2>Radno vreme</h2>
                <Hours />
              </section>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
