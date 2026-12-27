import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import {
  Search,
  Phone,
  Check,
  UserRound,
  CarFront,
  ArrowRight,
  LoaderCircle,
  Wrench,
  ChevronDown,
  Clock3,
  ArrowLeft,
} from "lucide-react";
export const services = [
  [
    "Diagnosticare auto",
    "Диагностика авто",
    "Verificăm șasiul și identificăm cauza zgomotelor sau vibrațiilor.",
    "Проверяем ходовую часть и выясняем причину шумов или вибрации.",
  ],
  [
    "Ulei și filtre",
    "Масло и фильтры",
    "Schimbăm uleiul de motor și filtrele potrivite modelului tău.",
    "Меняем моторное масло и фильтры с учётом модели автомобиля.",
  ],
  [
    "Sistem de frânare",
    "Тормозная система",
    "Verificăm și înlocuim lichidul de frână.",
    "Проверяем и меняем тормозную жидкость.",
  ],
  [
    "Geometrie roți 3D",
    "Развал-схождение 3D",
    "Măsurăm și reglăm unghiurile roților pe standul computerizat 3D.",
    "Проверяем и регулируем углы установки колёс на 3D-стенде.",
  ],
  [
    "Suspensie și direcție",
    "Подвеска и рулевое управление",
    "Reparăm caseta de direcție și înlocuim bucșele uzate.",
    "Ремонтируем рулевую рейку и меняем изношенные сайлентблоки.",
  ],
  [
    "Distribuție",
    "Привод ГРМ",
    "Înlocuim cureaua sau lanțul de distribuție.",
    "Меняем ремень или цепь ГРМ.",
  ],
  [
    "Ambreiaj",
    "Сцепление",
    "Reparăm sau înlocuim ambreiajul.",
    "Ремонтируем или меняем сцепление.",
  ],
  [
    "Anvelope",
    "Шиномонтаж",
    "Montăm anvelope și echilibrăm roțile autoturismelor.",
    "Монтируем шины и балансируем колёса легковых автомобилей.",
  ],
  [
    "Sistem de răcire",
    "Система охлаждения",
    "Verificăm și înlocuim lichidul de răcire.",
    "Проверяем и меняем охлаждающую жидкость.",
  ],
];
function workingDays() {
  const today = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Europe/Chisinau",
  }).format(new Date());
  const cursor = new Date(today + "T12:00:00Z");
  const days: Date[] = [];
  while (days.length < 6) {
    cursor.setUTCDate(cursor.getUTCDate() + 1);
    if (cursor.getUTCDay()) days.push(new Date(cursor));
  }
  return days;
}
function normalize(text: string) {
  return text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
}
export function Booking({
  initial,
  vehicle,
  ru,
  dismiss,
}: {
  initial: number;
  vehicle: string;
  ru: boolean;
  dismiss: () => void;
}) {
  const t = (ro: string, rus: string) => (ru ? rus : ro);
  const [index, setIndex] = useState(initial);
  const [query, search] = useState("");
  const [editing, edit] = useState(false);
  const [days] = useState(workingDays);
  const [day, pickDay] = useState(0);
  const [time, pickTime] = useState(0);
  const [stage, go] = useState<"schedule" | "details" | "sending" | "pending">(
    "schedule",
  );
  const [customer, setCustomer] = useState("");
  const [number, setNumber] = useState("");
  const [car, setCar] = useState(vehicle);
  const [error, setError] = useState("");
  const validPhone = /^(?:0|373|00373)?[1-9]\d{7}$/.test(
    number.replace(/[\s()+-]/g, ""),
  );
  useEffect(() => {
    if (stage !== "sending") return;
    const id = setTimeout(() => go("pending"), 850);
    return () => clearTimeout(id);
  }, [stage]);
  const field = useRef<HTMLInputElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const options = [
    ...services.map((s) => s[+ru]),
    t("Consultație", "Консультация"),
  ];
  const name = options.at(index)!;
  const ranges = [
    "09:00–12:00",
    "12:00–15:00",
    ...(days[day].getUTCDay() === 6 ? [] : ["15:00–19:00"]),
  ];
  const format = (d: Date, options: Intl.DateTimeFormatOptions) =>
    d.toLocaleDateString(ru ? "ru" : "ro", { ...options, timeZone: "UTC" });
  const date = format(days[day], { month: "long", day: "numeric" });
  const matches = options
    .map((label, i) => ({ label, i }))
    .filter(({ label, i }) =>
      normalize(label + " " + (services[i]?.[2 + Number(ru)] ?? "")).includes(
        normalize(query.trim()),
      ),
    );
  function finish(i: number) {
    setIndex(i);
    edit(false);
    search("");
    requestAnimationFrame(() => trigger.current?.focus());
  }
  function thumbnail(i: number) {
    return i >= 0 && i < 4 ? (
      <Image
        unoptimized
        width={48}
        height={40}
        src={"/" + i + ".webp"}
        alt=""
      />
    ) : (
      <span className="tool">
        <Wrench size={19} />
      </span>
    );
  }
  const summary = (
    <div className="summary">
      {thumbnail(index)}
      <div>
        <strong>{name}</strong>
        <p>
          {format(days[day], { dateStyle: "long" })} · {ranges[time]}
        </p>
      </div>
    </div>
  );
  if (stage === "pending")
    return (
      <div className="pending" role="status">
        <div className="stamp">
          <Clock3 size={32} />
        </div>
        <h3>{t("În așteptarea aprobării", "Ожидает одобрения")}</h3>
        <p>
          {t(
            "Cerere demo. Atelierul nu a primit datele tale și nu a fost rezervat niciun loc.",
            "Демо-заявка. Данные не отправлены в сервис, время не забронировано.",
          )}
        </p>
        {summary}
        <div className="receipt">
          {customer} · {car}
        </div>
        <button autoFocus className="primary" onClick={dismiss}>
          {t("Închide", "Закрыть")}
          <Check />
        </button>
      </div>
    );
  if (stage === "details" || stage === "sending")
    return (
      <form
        className="details"
        onSubmit={(e) => {
          e.preventDefault();
          if (stage !== "details") return;
          if (customer.trim().length < 2 || car.trim().length < 2) {
            setError(
              t(
                "Completează numele și automobilul.",
                "Введите имя и автомобиль.",
              ),
            );
            return;
          }
          if (!validPhone) {
            setError(
              t(
                "Introdu un număr din Moldova, de exemplu 060 123 456.",
                "Введите номер Молдовы, например 060 123 456.",
              ),
            );
            e.currentTarget
              .querySelector<HTMLInputElement>("input[type=tel]")
              ?.focus();
            return;
          }
          setError("");
          go("sending");
        }}
      >
        <button
          type="button"
          className="link"
          disabled={stage === "sending"}
          onClick={() => {
            go("schedule");
            requestAnimationFrame(() => trigger.current?.focus());
          }}
        >
          <ArrowLeft />
          {t("Modifică selecția", "Изменить выбор")}
        </button>
        {summary}
        <label>
          {t("Nume", "Имя")}
          <span>
            <UserRound />
            <input
              required
              autoFocus
              autoComplete="name"
              disabled={stage === "sending"}
              placeholder={t("Numele tău", "Ваше имя")}
              maxLength={70}
              value={customer}
              onChange={(e) => {
                setCustomer(e.target.value);
                setError("");
              }}
            />
          </span>
        </label>
        <label>
          {t("Telefon", "Телефон")}
          <span>
            <Phone />
            <input
              required
              disabled={stage === "sending"}
              type="tel"
              autoComplete="tel"
              placeholder="+373 60 123 456"
              maxLength={22}
              value={number}
              onChange={(e) => {
                setNumber(e.target.value);
                setError("");
              }}
            />
          </span>
        </label>
        <label>
          {t("Marca și modelul", "Марка и модель")}
          <span>
            <CarFront />
            <input
              required
              disabled={stage === "sending"}
              placeholder="Volkswagen Golf"
              maxLength={70}
              value={car}
              onChange={(e) => {
                setCar(e.target.value);
                setError("");
              }}
            />
          </span>
        </label>
        {error && <p role="alert">{error}</p>}
        <p>
          {t(
            "Demo · Cererea se simulează local. Datele nu se trimit.",
            "Демо · Данные остаются в браузере и не отправляются.",
          )}
        </p>
        <button
          type="submit"
          className="primary"
          disabled={stage === "sending"}
        >
          {stage === "sending" ? (
            <>
              <LoaderCircle />
              {t("Se trimite…", "Отправка…")}
            </>
          ) : (
            <>
              {t("Trimite spre aprobare", "Отправить на одобрение")}
              <ArrowRight />
            </>
          )}
        </button>
      </form>
    );
  return (
    <div
      className="steps"
      data-search={editing}
      onKeyDown={(e) => {
        if (editing && e.key === "Escape") {
          e.preventDefault();
          finish(index);
        }
      }}
    >
      <div className="picker" inert={!editing}>
        <button className="link" onClick={() => finish(index)}>
          <ArrowLeft />
          {t("Înapoi", "Назад")}
        </button>
        <div className="search">
          <Search size={19} />
          <input
            ref={field}
            aria-label={t("Caută un serviciu", "Поиск услуги")}
            placeholder={t("Caută un serviciu…", "Поиск услуги…")}
            value={query}
            onChange={(e) => search(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && matches.length === 1)
                finish(matches[0].i);
            }}
          />
        </div>
        <div className="results" key={query}>
          {matches.map(({ label, i }) => (
            <button
              key={i}
              aria-pressed={name === label}
              onClick={() => finish(i)}
            >
              {thumbnail(i)}
              {label}
              {name === label && <Check size={18} />}
            </button>
          ))}
          {!matches.length && (
            <p>
              {t("Niciun rezultat.", "Ничего не найдено.")}{" "}
              <button className="link" onClick={() => finish(-1)}>
                {options.at(-1)} →
              </button>
            </p>
          )}
        </div>
      </div>
      <div className="schedule" inert={editing}>
        <div className="serviceChoice">
          {vehicle && (
            <p className="vehicle-note">
              <CarFront size={17} />
              {car || vehicle}
            </p>
          )}
          <div>{t("Serviciu", "Услуга")}</div>
          <button
            ref={trigger}
            className="trigger"
            onClick={() => {
              edit(true);
              requestAnimationFrame(() =>
                field.current?.focus({ preventScroll: true }),
              );
            }}
          >
            {thumbnail(index)}
            {name}
            <ChevronDown size={18} />
          </button>
          <p>
            {index >= 0
              ? services[index][2 + Number(ru)]
              : t(
                  "Descrie problema la telefon. Te ajutăm să alegi serviciul.",
                  "Опишите проблему по телефону. Поможем выбрать услугу.",
                )}
          </p>
        </div>
        <fieldset>
          <legend>
            {t("Data preferată", "Желаемая дата")}
            <span>{date}</span>
          </legend>
          <div className="choices">
            <i
              aria-hidden
              style={{
                transform: "translateX(calc(" + day + " * (100% + var(--gap)))",
              }}
            />
            {days.map((d, i) => (
              <label key={i}>
                <input
                  type="radio"
                  name="date"
                  checked={day === i}
                  onChange={() => {
                    pickDay(i);
                    if (d.getUTCDay() === 6 && time === 2) pickTime(0);
                  }}
                  aria-label={format(d, { dateStyle: "full" })}
                />
                {format(d, { weekday: "short" }).replace(".", "")}
                <b>{d.getUTCDate()}</b>
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>{t("Interval orar", "Время")}</legend>
          <div className="choices times">
            <i
              aria-hidden
              style={{
                width:
                  "calc((100% + var(--gap)) / " +
                  ranges.length +
                  " - var(--gap))",
                transform:
                  "translateX(calc(" + time + " * (100% + var(--gap)))",
              }}
            />
            {ranges.map((range, i) => (
              <label key={range}>
                <input
                  type="radio"
                  name="time"
                  checked={time === i}
                  onChange={() => pickTime(i)}
                />
                {range}
              </label>
            ))}
          </div>
        </fieldset>
        <p className="notice">
          <Clock3 size={17} />
          {t(
            "Demo · Intervalul ales necesită aprobarea atelierului.",
            "Демо · Выбранное время требует одобрения сервиса.",
          )}
        </p>
        <button className="primary" onClick={() => go("details")}>
          {t("Continuă", "Далее")}
          <ArrowRight />
        </button>
      </div>
    </div>
  );
}
