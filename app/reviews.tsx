import { useState } from "react";
import Image from "next/image";
import { ArrowRight, ArrowLeft, ArrowUpRight } from "lucide-react";
const reviews = [
  [
    "Rodideal Mihai",
    "Mercedes-Benz",
    "mihai-75x75-e1b",
    "Personal foarte amabil și priceput în domeniul dat, sunt mulțumit!",
    "Очень вежливые и знающие специалисты, я доволен!",
  ],
  [
    "Filip Alex",
    "Volkswagen Golf",
    "alex-75x75-120",
    "…cel mai nou echipament și aparataj și nu în ultimul rând cu cel mai amabil colectiv.",
    "…новейшее оборудование и, что немаловажно, очень приветливый коллектив.",
  ],
  [
    "Mircea MV",
    "BMW",
    "mircea-75x75-d24",
    "Reglare geometrie roți față și spate – calitate și profesionalism. Recomand.",
    "Регулировка передних и задних колёс — качественно и профессионально. Рекомендую.",
  ],
];
export default function Reviews({ ru }: { ru: boolean }) {
  const [current, show] = useState(0);
  const review = reviews[current];
  return (
    <section className="wrap block" id="recenzii">
      <div className="heading">
        <h2>{ru ? "Отзывы клиентов" : "Ce spun clienții"}</h2>
        <a className="link" href="https://carland.md/#comentarii">
          {ru ? "Оригиналы отзывов" : "Recenzii originale"}
          <ArrowUpRight />
        </a>
      </div>
      <div className="stories">
        <div className="people">
          {reviews.map(([name, model, file], i) => (
            <button
              key={file}
              aria-pressed={i === current}
              onClick={() => show(i)}
              aria-label={name + " · " + model}
            >
              <Image
                alt=""
                width={54}
                height={54}
                unoptimized
                src={"/client_" + file + ".jpg"}
              />
              <span>
                {name}
                <em>{model}</em>
              </span>
              {i === current && <ArrowRight />}
            </button>
          ))}
        </div>
        <div className="story">
          <div aria-live="polite" key={current}>
            <blockquote>{review[ru ? 4 : 3]}</blockquote>
            <cite>
              {review[0]} · {review[1]}
            </cite>
          </div>
          <div className="controls">
            <button
              aria-label={ru ? "Назад" : "Înapoi"}
              onClick={() => show((current + 2) % 3)}
            >
              <ArrowLeft />
            </button>
            <button
              aria-label={ru ? "Далее" : "Înainte"}
              onClick={() => show((current + 1) % 3)}
            >
              <ArrowRight />
            </button>
            <span>0{current + 1}</span>
            <div>
              <i style={{ transform: "translateX(" + current * 100 + "%)" }} />
            </div>
            03
          </div>
        </div>
      </div>
    </section>
  );
}
