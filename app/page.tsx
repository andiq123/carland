"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  ArrowRight,
  CalendarDays,
  ChevronDown,
  Clock3,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  X,
} from "lucide-react";

import { Booking, services } from "./booking";
import { Vehicles, Journal } from "./workshop";
import Reviews from "./reviews";
const anchors = [
  "acasa",
  "servicii",
  "despre",
  "lucrari",
  "recenzii",
  "contacte",
];
const maps =
  "https://www.google.com/maps/dir/?api=1&destination=Calea+Basarabiei+44+Chisinau+Moldova";
const phone = "tel:+37360608000";
function Logo() {
  return (
    <a className="logo" href="#acasa" aria-label="CarLand">
      <i />
      <i />
      <i />
      CAR<span>LAND</span>
    </a>
  );
}
export default function Home() {
  const [ru, setRu] = useState(false);
  const [menu, setMenu] = useState(false);
  const [language, setLanguage] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [selected, select] = useState<{
    index: number;
    vehicle: string;
  } | null>(null);
  const [active, setActive] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const t = (ro: string, rus: string) => (ru ? rus : ro);
  const labels = ru
    ? ["Главная", "Услуги", "О нас", "Работы", "Отзывы", "Контакты"]
    : ["Acasă", "Servicii", "Despre noi", "Lucrări", "Recenzii", "Contacte"];
  const address = t("str. Calea Basarabiei 44", "ул. Каля Басарабией, 44");
  const hours = t("Lu–Vi", "Пн–Пт") + " 09:00–19:00";
  const sat = t("Sâ", "Сб") + " 09:00–15:00";
  const book = t("Programează-te", "Записаться");
  async function dismiss() {
    const el = dialog.current;
    if (!el?.open || el.classList.contains("leaving")) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.close();
      return;
    }
    el.classList.add("leaving");
    await el
      .getAnimations()
      .find(
        (animation) =>
          animation instanceof CSSAnimation &&
          animation.animationName === "leave",
      )
      ?.finished.catch(() => {});
    el.classList.remove("leaving");
    el.close();
  }
  function appointment(index = -1, vehicle = "") {
    select({ index, vehicle });
    dialog.current?.showModal();
  }
  useEffect(() => {
    document.documentElement.lang = ru ? "ru" : "ro";
  }, [ru]);
  useEffect(() => {
    function scroll() {
      let current = 0;
      anchors.forEach((id, i) => {
        if (
          document.getElementById(id)!.getBoundingClientRect().top <=
          window.innerHeight * 0.36
        )
          current = i;
      });
      setActive(
        window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 3
          ? anchors.length - 1
          : current,
      );
    }
    function close(event?: MouseEvent) {
      if (
        event
          ?.composedPath()
          .some(
            (node) =>
              node instanceof Element &&
              node.matches(".lang > button, .mobile"),
          )
      )
        return;
      setMenu(false);
      setLanguage(false);
    }
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") close();
    }
    scroll();
    window.addEventListener("scroll", scroll);
    document.addEventListener("click", close);
    document.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("scroll", scroll);
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", escape);
    };
  }, []);
  return (
    <>
      <header>
        <div className="wrap bar">
          <Logo />
          <nav className={menu ? "open" : ""}>
            {labels.map((label, i) => (
              <a
                key={i}
                href={"#" + anchors[i]}
                aria-current={active === i ? "location" : undefined}
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="tools">
            <div className="lang">
              <button
                aria-expanded={language}
                aria-label={t("Limba", "Язык")}
                onClick={(e) => {
                  e.stopPropagation();
                  setLanguage(!language);
                  setMenu(false);
                }}
              >
                {ru ? "RU" : "RO"} <ChevronDown size={15} />
              </button>
              {language && (
                <div>
                  {["Română", "Русский"].map((l, i) => (
                    <button key={l} onClick={() => setRu(!!i)}>
                      {l}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <a className="call" href={phone} aria-label="060 608 000">
              <Phone size={19} />
              <span>060 608 000</span>
            </a>
            <button
              className="mobile"
              aria-expanded={menu}
              aria-label={t("Meniu", "Меню")}
              onClick={(e) => {
                e.stopPropagation();
                setMenu(!menu);
                setLanguage(false);
              }}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <main id="acasa">
        <section className="hero">
          <Image
            className="scene"
            src="/service.webp"
            fill
            unoptimized
            preload
            alt=""
          />
          <div className="wrap stage">
            <div className="pitch">
              <div className="kicker">
                {t("Service auto multimarcă", "Мультибрендовый сервис")}
              </div>
              <h1>
                <span className="first-line">
                  {t("Service auto", "Автосервис")}
                </span>
                <span>{t("în Chișinău", "в Кишинёве")}</span>
              </h1>
              <p>
                {t(
                  "Diagnosticare, întreținere și reparații pentru mașina ta. Lucrări cu garanție, indiferent de marcă.",
                  "Диагностика, обслуживание и ремонт вашего автомобиля. Гарантия на работы для всех марок.",
                )}
              </p>
              <div className="actions">
                <button className="primary" onClick={() => appointment()}>
                  <CalendarDays />
                  {book}
                </button>
                <a className="outline" href="#servicii">
                  {t("Vezi serviciile", "Все услуги")}
                  <ArrowDown />
                </a>
              </div>
            </div>
            <div className="facts">
              <a href={maps}>
                <MapPin />
                <div>
                  <small>{t("Locație", "Адрес")}</small>
                  {address}
                </div>
              </a>
              <div>
                <Clock3 />
                <div>
                  <small>{t("Program de lucru", "График работы")}</small>
                  {hours} <b>·</b> {sat}
                </div>
              </div>
              <div>
                <ShieldCheck />
                <div>
                  <small>{t("Garanție", "Гарантия")}</small>
                  {t("Piese și manoperă", "Запчасти и работы")}
                </div>
              </div>
              <a className="down" href="#servicii" aria-label={labels[1]}>
                <ArrowDown />
              </a>
            </div>
          </div>
        </section>
        <section className="wrap block" id="servicii">
          <div className="heading">
            <h2>{t("Serviciile noastre", "Наши услуги")}</h2>
            <button
              className="link"
              aria-expanded={expanded}
              onClick={() => setExpanded(!expanded)}
            >
              {expanded
                ? t("Vezi mai puține", "Свернуть")
                : t("Toate serviciile", "Все услуги")}
              <ArrowRight />
            </button>
          </div>
          <div className="grid">
            {services.map((s, i) =>
              i < 4 || expanded ? (
                <button
                  key={i}
                  className={i < 4 ? "card" : "extra"}
                  onClick={() => appointment(i)}
                >
                  {i < 4 && (
                    <Image src={"/" + i + ".webp"} fill unoptimized alt="" />
                  )}
                  <strong>{s[+ru]}</strong>
                  <ArrowUpRight />
                </button>
              ) : null,
            )}
          </div>
        </section>
        <Vehicles ru={ru} appointment={appointment} />
        <section id="despre">
          <div className="wrap block split">
            <div className="workshop">
              <Image
                width={400}
                height={600}
                alt=""
                src="/bay.jpg"
                unoptimized
              />
              <Image
                width={400}
                height={600}
                alt=""
                src="/technician.jpg"
                unoptimized
              />
            </div>
            <div>
              <div className="kicker">CarLand · {t("Chișinău", "Кишинёв")}</div>
              <h2>{t("În atelierul nostru", "В нашей мастерской")}</h2>
              <p>
                {t(
                  "La atelierul nostru din Chișinău lucrăm cu automobile de toate mărcile, de până la 4 tone. De la schimbul de ulei la reparația direcției, oferim garanție pentru lucrări și pentru piesele cumpărate de la noi.",
                  "В нашей мастерской в Кишинёве обслуживаем автомобили всех марок весом до 4 тонн. Даём гарантию на работы и приобретённые у нас запчасти.",
                )}
              </p>
              <a href={maps} className="link">
                {address}
                <ArrowUpRight />
              </a>
            </div>
          </div>
        </section>
        <Journal ru={ru} appointment={appointment} />
        <Reviews ru={ru} />
      </main>
      <footer id="contacte">
        <div className="wrap block">
          <Logo />
          <div className="contact">
            <div>
              <a href={phone}>060 608 000</a>
              <a href={maps}>
                {address}, {t("Chișinău", "Кишинёв")} <ArrowUpRight size={17} />
              </a>
            </div>
            <div>
              {hours}
              <br />
              {sat}
              <br />
              {t("Duminică închis", "Вс выходной")}
            </div>
            <button className="primary" onClick={() => appointment()}>
              <CalendarDays />
              {book}
            </button>
          </div>
        </div>
      </footer>
      <dialog
        ref={dialog}
        onCancel={(e) => {
          e.preventDefault();
          dismiss();
        }}
        onClose={() => select(null)}
        aria-labelledby="book"
        onClick={(e) => {
          if (e.target === dialog.current) dismiss();
        }}
      >
        <div className="panel">
          <button
            className="close"
            aria-label={t("Închide", "Закрыть")}
            onClick={() => dismiss()}
          >
            <X />
          </button>
          <h2 id="book">{t("Programare", "Запись")}</h2>
          {selected !== null && (
            <Booking
              initial={selected.index}
              vehicle={selected.vehicle}
              ru={ru}
              dismiss={dismiss}
            />
          )}
        </div>
      </dialog>
    </>
  );
}
