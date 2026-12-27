import { useEffect } from "react";
import { Link } from "react-router-dom";
import { pages, fleet, reviews, faqs, driverAllowance } from "./data";
import Actions from "./components/WhatsAppButton";
import Form from "./components/WhatsAppBookingForm";
import FleetCard, { rs } from "./components/FleetCard";
import ReviewCard from "./components/ReviewCard";
import Contact from "./components/ContactBlock";
const S = ({ title, children }) => (
  <section className="wrap py-10">
    {title && <h2>{title}</h2>}
    {children}
  </section>
);
const Links = ({ list }) => (
  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
    {list.map((x) => (
      <article key={x.path} className="border p-4">
        <h3 className="text-xl mb-3">
          <Link className="underline" to={x.path}>
            {x.nav}
          </Link>
        </h3>
        <Actions msg={`I want to book: ${x.nav}`} />
      </article>
    ))}
  </div>
);
export default function Page({ page }) {
  const { path, h1, desc, sections, group } = page,
    home = path === "/";
  useEffect(() => {
    document.title = page.title;
    document.querySelector("meta[name=description]").content = desc;
    scrollTo(0, 0);
  }, [page]);
  return (
    <main>
      <div className="bg-navy text-white py-12">
        <div className={`wrap grid gap-8 ${home ? "lg:grid-cols-2" : ""}`}>
          <div>
            <h1 className="text-4xl md:text-6xl mb-4">{h1}</h1>
            <p className="text-lg mb-5">{desc}</p>
            {home && (
              <p className="inline-block bg-amber text-navy font-semibold rounded px-3 py-1 mb-5">
                5.0 ★ on Google, 20+ reviews
              </p>
            )}
            <Actions msg={`I want to book a cab: ${h1}`} />
          </div>
          {home && <Form />}
        </div>
      </div>
      {sections.map(([t, b]) => (
        <S key={t} title={t}>
          <p className="max-w-2xl">{b}</p>
        </S>
      ))}
      {(home || path === "/fleet") && (
        <S title="Our fleet">
          <div className="grid gap-4 md:grid-cols-2">
            {fleet.map((c) => (
              <FleetCard key={c.name} car={c} />
            ))}
          </div>
        </S>
      )}
      {(home || path === "/services") && (
        <S title="Popular services">
          <Links list={pages.filter((x) => x.group === "s")} />
        </S>
      )}
      {(home || path === "/outstation-taxi") && (
        <S title="Outstation routes">
          <Links list={pages.filter((x) => x.group === "r")} />
        </S>
      )}
      {path === "/tariff-and-faqs" && (
        <S title="Fare table">
          <div className="overflow-x-auto">
            <table className="w-full text-left [&_td]:border [&_td]:p-2 [&_th]:border [&_th]:p-2">
              <thead>
                <tr>
                  {[
                    "Cab",
                    "8hr / 80km",
                    "12hr / 120km",
                    "Outstation per km",
                  ].map((x) => (
                    <th key={x}>{x}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {fleet.map((c) => (
                  <tr key={c.name}>
                    <td>{c.name}</td>
                    <td>{rs(c.h8)}</td>
                    <td>{rs(c.h12)}</td>
                    <td>{rs(c.km)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="my-3">
            Driver allowance: {rs(driverAllowance, " per day")}. Toll and
            parking are extra unless your quote says otherwise.
          </p>
          <Actions msg="Please share your tariff." />
        </S>
      )}
      {(home || path === "/about") && (
        <S title="What riders say">
          <div className="grid gap-5 md:grid-cols-3">
            {reviews.map((r) => (
              <ReviewCard key={r} text={r} />
            ))}
          </div>
        </S>
      )}
      {(home || path === "/tariff-and-faqs") && (
        <S title="Questions">
          {faqs.map(([q, a]) => (
            <details key={q} className="border-b py-3">
              <summary className="font-semibold cursor-pointer">{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </S>
      )}
      {path === "/contact" && (
        <S>
          <Contact />
        </S>
      )}
    </main>
  );
}
