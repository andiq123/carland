import Image from "next/image";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, Plus, Minus } from "lucide-react";
import "./workshop.css";

type Props = {
  ru: boolean;
  appointment: (index: number, vehicle?: string) => void;
};
const makes = [
  "Mercedes-Benz",
  "Volkswagen",
  "Toyota",
  "Porsche",
  "Ford",
  "Nissan",
  "Mazda",
  "Volvo",
];

export function Vehicles({ ru, appointment }: Props) {
  const [vehicle, setVehicle] = useState("");
  const label = ru ? "Марка и модель" : "Marca și modelul";
  return (
    <section className="wrap vehicles" aria-labelledby="vehicles-title">
      <div className="vehicle-prompt">
        <div>
          <h2 id="vehicles-title">
            {ru ? "На чём вы ездите?" : "Ce mașină conduci?"}
          </h2>
          <p>
            {ru
              ? "Выберите марку или укажите свой автомобиль для записи."
              : "Alege marca sau scrie modelul pentru programare."}
          </p>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            appointment(-1, vehicle.trim());
          }}
        >
          <span aria-hidden="true">MD</span>
          <input
            value={vehicle}
            aria-label={label}
            maxLength={70}
            onChange={(e) => setVehicle(e.target.value)}
            placeholder={label}
          />
          <button
            aria-label={ru ? "Перейти к записи" : "Continuă la programare"}
          >
            <ArrowRight />
          </button>
        </form>
      </div>
      <div className="marques">
        {makes.map((make) => {
          const chosen = vehicle === make;
          return (
            <button
              key={make}
              aria-pressed={chosen}
              onClick={() => setVehicle(chosen ? "" : make)}
            >
              <span>
                <Image
                  unoptimized
                  src={"/" + make.split("-")[0].toLowerCase() + ".png"}
                  width={86}
                  height={67}
                  alt=""
                />
              </span>
              {make}
            </button>
          );
        })}
      </div>
    </section>
  );
}

const jobs = [
  {
    model: "Toyota Land Cruiser 100",
    date: "21.12.2020",
    image: "shock",
    service: 4,
    title: ["Amortizoare hidraulice", "Гидравлические амортизаторы"],
    story: [
      "Mașina se înclina într-o parte. Echipa a găsit scurgeri la amortizoare și le-a înlocuit pe ambele punți.",
      "Автомобиль кренился на одну сторону. Мастера обнаружили течь и заменили передние и задние амортизаторы.",
    ],
    slug: "inlocuirea-amortizoarelor-hidraulice-fata-spate-toyota-land-cruiser-100",
  },
  {
    model: "Audi A4",
    date: "24.03.2021",
    image: "pump",
    service: 8,
    title: ["Pierdere de antigel", "Утечка антифриза"],
    story: [
      "Martorul pentru lichidul de răcire s-a aprins, iar de sub capotă ieșea abur. La verificare, echipa a găsit scurgerea la pompa de apă.",
      "Загорелся индикатор уровня антифриза, из-под капота пошёл пар. При осмотре нашли течь в водяном насосе.",
    ],
    slug: "scurgerea-lichidului-de-racire-la-audi-a4",
  },
  {
    model: "Mercedes-Benz S 63 AMG",
    date: "29.12.2020",
    image: "filter",
    service: 1,
    title: ["Schimb de ulei și filtre", "Замена масла и фильтров"],
    story: [
      "Pentru acest AMG din 2017, atelierul a folosit ulei original și a schimbat patru filtre — de ulei, combustibil, aer și habitaclu.",
      "Для этого AMG 2017 года использовали оригинальное масло и заменили четыре фильтра — масляный, топливный, воздушный и салонный.",
    ],
    slug: "schimbare-ulei-i-filtre-la-mercedes-benz-s-63-amg-2017",
  },
];
export function Journal({ ru, appointment }: Props) {
  const [current, show] = useState(0);
  const job = jobs[current];
  return (
    <section id="lucrari" className="journal">
      <div className="wrap block">
        <div className="heading">
          <h2>{ru ? "Наши работы" : "Lucrări efectuate"}</h2>
          <a className="link" href="https://carland.md/ro/blog/">
            {ru ? "Архив CarLand" : "Arhiva CarLand"}
            <ArrowUpRight />
          </a>
        </div>
        <div className="spread">
          <figure>
            <div className="technical">
              <i /> CARLAND &nbsp; / &nbsp; {ru ? "АРХИВ" : "ARHIVĂ"} &nbsp; 0
              {current + 1}
            </div>
            <Image
              key={job.image}
              unoptimized
              src={"/" + job.image + ".webp"}
              alt=""
              width={724}
              height={724}
            />
            <figcaption className="technical">
              {job.date}
              <span>{job.title[+ru]}</span>
            </figcaption>
          </figure>
          <div className="jobs">
            {jobs.map((item, i) => (
              <div className="job" key={item.model}>
                <button
                  aria-expanded={current === i}
                  aria-disabled={current === i}
                  aria-controls={"case-" + i}
                  onClick={() => show(i)}
                >
                  <span>0{i + 1}</span>
                  {item.model}
                  {current === i ? <Minus /> : <Plus />}
                </button>
                <div id={"case-" + i} className="case" inert={current !== i}>
                  <div>
                    <strong>{item.title[+ru]}</strong>
                    <p>{item.story[+ru]}</p>
                    <div className="case-actions">
                      <button onClick={() => appointment(item.service)}>
                        {ru ? "Записаться" : "Programează-te"}{" "}
                        <ArrowRight size={17} />
                      </button>
                      <a href={"https://carland.md/ro/blog/" + item.slug}>
                        {ru ? "Статья (RO)" : "Articol original"}{" "}
                        <ArrowUpRight size={16} />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
