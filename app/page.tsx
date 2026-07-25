import CarSheen from "@/components/CarSheen";
import Reveal from "@/components/Reveal";
import WhatsAppCta from "@/components/WhatsAppCta";
import { whatsappLinkCustom } from "@/lib/whatsapp";

const paquetes = [
  {
    nombre: "Básico",
    descripcion: "Ideal para el mantenimiento semanal de tu vehículo.",
    incluye: [
      "Lavado exterior a mano",
      "Aspirado de interiores",
      "Limpieza de vidrios y espejos",
      "Brillo de llantas",
    ],
    destacado: false,
  },
  {
    nombre: "Premium",
    descripcion: "Limpieza profunda por dentro y por fuera.",
    incluye: [
      "Todo lo del paquete Básico",
      "Limpieza de tablero y paneles",
      "Acondicionador de plásticos",
      "Cera express de protección",
    ],
    destacado: true,
  },
  {
    nombre: "Detailing",
    descripcion: "Restauración y protección de nivel profesional.",
    incluye: [
      "Todo lo del paquete Premium",
      "Descontaminación de pintura",
      "Limpieza profunda de tapicería",
      "Sellado y acabado premium",
    ],
    destacado: false,
  },
];

const pasos = [
  {
    titulo: "Escríbenos por WhatsApp",
    descripcion: "Cuéntanos qué necesitas y qué paquete te interesa.",
    icono: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-7 w-7" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.86 9.86 0 0 1-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8Z" />
      </svg>
    ),
  },
  {
    titulo: "Coordinamos tu cita",
    descripcion: "Acordamos fecha, hora y dirección que te convengan.",
    icono: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-7 w-7" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
      </svg>
    ),
  },
  {
    titulo: "Un técnico llega a ti",
    descripcion: "Llegamos a tu domicilio con equipo y productos propios.",
    icono: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-7 w-7" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
      </svg>
    ),
  },
];

const diferenciadores = [
  {
    titulo: "Servicio confiable",
    descripcion:
      "Citas confirmadas y técnicos identificados. Sabes quién llega, a qué hora y qué servicio recibirás.",
  },
  {
    titulo: "Sin coordinación informal",
    descripcion:
      "Nada de llamadas perdidas ni acuerdos a medias: todo queda claro y por escrito desde WhatsApp.",
  },
  {
    titulo: "Equipo estandarizado",
    descripcion:
      "Cada técnico trabaja con el mismo equipo y productos premium, para un resultado consistente en cada visita.",
  },
  {
    titulo: "Seguimiento del servicio",
    descripcion:
      "Llevamos historial de tu vehículo: qué se le hizo y cuándo, para recomendarte el cuidado que necesita.",
  },
];

const sellos = [
  {
    texto: "Servicio a domicilio",
    icono: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955a1.125 1.125 0 0 1 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75" />
      </svg>
    ),
  },
  {
    texto: "Equipo y productos premium",
    icono: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z" />
      </svg>
    ),
  },
  {
    texto: "Historial de tu vehículo",
    icono: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
      </svg>
    ),
  },
];

const zonas = ["Santa Tecla", "Antiguo Cuscatlán", "Santa Elena"];

function CheckIcon({ className = "text-agua" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      className={`mt-0.5 h-4 w-4 shrink-0 ${className}`}
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
    </svg>
  );
}

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section id="inicio" className="bg-abisal text-espuma">
        <div className="mx-auto max-w-6xl px-6">
          <header className="flex items-center justify-between py-6">
            <span className="font-display text-lg font-bold tracking-tight">
              lávamelo <span className="text-agua">todo</span>
            </span>
            <nav aria-label="Secciones" className="hidden gap-8 text-sm text-niebla md:flex">
              <a href="#paquetes" className="transition-colors hover:text-espuma">
                Paquetes
              </a>
              <a href="#como-funciona" className="transition-colors hover:text-espuma">
                Cómo funciona
              </a>
              <a href="#por-que" className="transition-colors hover:text-espuma">
                Por qué nosotros
              </a>
              <a href="#empresas" className="transition-colors hover:text-espuma">
                Empresas
              </a>
            </nav>
          </header>

          <div className="grid items-center gap-10 pb-10 pt-10 sm:pt-16 lg:grid-cols-2 lg:gap-6">
            <div className="text-center lg:text-left">
              <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl">
                Tu carro limpio, sin perder tu tiempo{" "}
                <span className="text-agua">ni el control</span>
              </h1>
              <p className="mx-auto mt-6 max-w-xl text-lg text-niebla lg:mx-0">
                Agenda tu lavado en minutos por WhatsApp. Elige tu paquete,
                confirma tu dirección y un técnico llega a ti.
              </p>
              <div className="mt-9">
                <WhatsAppCta label="Agenda tu cita" className="w-full sm:w-auto" />
              </div>
            </div>

            <CarSheen className="mx-auto w-full max-w-xl lg:max-w-none" />
          </div>

          {/* Ficha de confianza */}
          <div className="grid grid-cols-1 divide-y divide-destello/10 border-t border-destello/10 py-2 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {sellos.map((sello) => (
              <div
                key={sello.texto}
                className="flex items-center justify-center gap-3 px-4 py-4 text-sm text-niebla"
              >
                <span className="text-agua">{sello.icono}</span>
                {sello.texto}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Paquetes */}
      <section id="paquetes" className="mx-auto max-w-6xl scroll-mt-8 px-6 py-24">
        <Reveal>
          <h2 className="text-center font-display text-3xl font-bold tracking-tight text-abisal sm:text-4xl">
            Paquetes
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-pizarra">
            Elige el nivel de cuidado que tu vehículo necesita hoy.
          </p>
        </Reveal>
        <div className="mt-14 grid items-start gap-6 md:grid-cols-3">
          {paquetes.map((paquete, i) => (
            <Reveal key={paquete.nombre} delay={i * 120}>
              {paquete.destacado ? (
                <article className="motion-lift relative flex flex-col rounded-3xl bg-abisal p-8 pt-10 text-espuma shadow-2xl shadow-abisal/40 ring-2 ring-cera/70 transition-transform duration-200 hover:-translate-y-1.5 md:-translate-y-4 md:hover:-translate-y-6">
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-cera px-4 py-1 font-display text-xs font-semibold text-abisal">
                    El más pedido
                  </span>
                  <h3 className="font-display text-2xl font-bold">
                    {paquete.nombre}
                  </h3>
                  <p className="mt-2 text-sm text-niebla">{paquete.descripcion}</p>
                  <ul className="mt-6 flex-1 space-y-3 text-sm">
                    {paquete.incluye.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <CheckIcon className="text-cera" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <WhatsAppCta
                    label="Agendar este paquete"
                    packageName={`Paquete ${paquete.nombre}`}
                    className="mt-8 w-full text-sm"
                  />
                </article>
              ) : (
                <article className="motion-lift flex flex-col rounded-3xl bg-white p-8 shadow-sm ring-1 ring-linea transition-[box-shadow,transform] duration-200 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-marea/10 hover:ring-agua/50">
                  <h3 className="font-display text-2xl font-bold text-abisal">
                    {paquete.nombre}
                  </h3>
                  <p className="mt-2 text-sm text-bruma">{paquete.descripcion}</p>
                  <ul className="mt-6 flex-1 space-y-3 text-sm text-pizarra">
                    {paquete.incluye.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <CheckIcon />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <WhatsAppCta
                    label="Agendar este paquete"
                    packageName={`Paquete ${paquete.nombre}`}
                    variant="outline"
                    className="mt-8 w-full text-sm"
                  />
                </article>
              )}
            </Reveal>
          ))}
        </div>
      </section>

      {/* Cómo funciona */}
      <section id="como-funciona" className="scroll-mt-8 bg-white py-24">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <h2 className="text-center font-display text-3xl font-bold tracking-tight text-abisal sm:text-4xl">
              Cómo funciona
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-center text-pizarra">
              Tres pasos entre tu carro sucio y tu carro como nuevo.
            </p>
          </Reveal>
          <div className="relative mt-16">
            {/* Línea de flujo que conecta los pasos */}
            <div
              aria-hidden="true"
              className="absolute left-[16.66%] right-[16.66%] top-7 hidden border-t-2 border-dashed border-agua/40 sm:block"
            />
            <div className="grid gap-12 sm:grid-cols-3 sm:gap-6">
              {pasos.map((paso, i) => (
                <Reveal key={paso.titulo} delay={i * 120} className="relative text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-abisal text-agua shadow-lg shadow-abisal/20 ring-4 ring-white">
                    {paso.icono}
                  </div>
                  <p className="mt-5 font-display text-4xl font-extrabold text-agua/30">
                    0{i + 1}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold text-abisal">
                    {paso.titulo}
                  </h3>
                  <p className="mx-auto mt-2 max-w-xs text-sm text-pizarra">
                    {paso.descripcion}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Por qué lávamelo todo */}
      <section id="por-que" className="scroll-mt-8 bg-marea py-24 text-espuma">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <h2 className="text-center font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Por qué lávamelo todo
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-center text-niebla">
              No somos otro carwash: somos un servicio con procesos.
            </p>
          </Reveal>
          <div className="mt-14 grid gap-5 sm:grid-cols-2">
            {diferenciadores.map((punto, i) => (
              <Reveal key={punto.titulo} delay={(i % 2) * 120}>
                <div className="motion-lift h-full rounded-2xl bg-white/5 p-7 ring-1 ring-destello/10 transition-[background-color,box-shadow,transform] duration-200 hover:-translate-y-1 hover:bg-white/[0.08] hover:ring-agua/40">
                  <h3 className="font-display text-lg font-bold">{punto.titulo}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-niebla">
                    {punto.descripcion}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Convenios Corporativos */}
      <section id="empresas" className="scroll-mt-8 bg-espuma py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <span className="inline-block rounded-full bg-agua/10 px-3 py-1 font-display text-xs font-semibold uppercase tracking-widest text-agua">
                B2B · Convenios Corporativos
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-abisal sm:text-4xl">
                ¿Tu empresa tiene parqueo?
              </h2>
              <p className="mt-4 text-lg text-pizarra">
                Llevamos el servicio directamente al estacionamiento de tu edificio
                u oficina. Los empleados trabajan; su auto queda como nuevo.
              </p>
              <div className="mt-9">
                <WhatsAppCta
                  label="Solicitar propuesta para mi empresa"
                  href={whatsappLinkCustom(
                    "Hola, quisiera información sobre convenios corporativos con lávamelo todo"
                  )}
                  className="w-full sm:w-auto"
                />
              </div>
            </Reveal>

            <Reveal delay={120}>
              <ul className="space-y-5">
                {[
                  {
                    titulo: "Sin mover el carro del parqueo",
                    descripcion:
                      "El técnico va al estacionamiento de tu empresa. Cero interrupciones para el empleado.",
                    icono: (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 0 0-3.213-9.193 2.056 2.056 0 0 0-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 0 0-10.026 0 1.106 1.106 0 0 0-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
                      </svg>
                    ),
                  },
                  {
                    titulo: "Tarifas preferenciales por volumen",
                    descripcion:
                      "Paquetes con descuento para grupos de empleados. Mientras más carros, mejor la tarifa.",
                    icono: (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 0 1 3 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 0 0-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 0 1-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 0 0 3 15h-.75" />
                      </svg>
                    ),
                  },
                  {
                    titulo: "Programa mensual de mantenimiento",
                    descripcion:
                      "Calendario fijo para flotas o grupos de empleados. Sin coordinar cada vez.",
                    icono: (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
                      </svg>
                    ),
                  },
                  {
                    titulo: "Facturación a nombre de la empresa",
                    descripcion:
                      "Proceso de pago ordenado y documentado para tu departamento de administración.",
                    icono: (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
                      </svg>
                    ),
                  },
                ].map((item) => (
                  <li key={item.titulo} className="flex gap-4">
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-abisal text-agua">
                      {item.icono}
                    </span>
                    <div>
                      <p className="font-display font-semibold text-abisal">{item.titulo}</p>
                      <p className="mt-0.5 text-sm text-pizarra">{item.descripcion}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-abisal text-niebla">
        <div className="mx-auto max-w-6xl px-6 py-20 text-center">
          <Reveal>
            <h2 className="font-display text-3xl font-bold tracking-tight text-espuma">
              ¿Listo para tu próximo lavado?
            </h2>
            <div className="mt-7">
              <WhatsAppCta label="Agenda tu cita" className="w-full sm:w-auto" />
            </div>
          </Reveal>
          <div className="mt-14 border-t border-destello/10 pt-10">
            <p className="font-display text-sm font-semibold uppercase tracking-widest text-espuma">
              Zona de cobertura
            </p>
            <p className="mt-2 text-sm">{zonas.join(" · ")}</p>
            <div className="mt-7 flex items-center justify-center gap-6 text-sm">
              <a href="#" className="transition-colors hover:text-espuma">
                Instagram
              </a>
              <a href="#" className="transition-colors hover:text-espuma">
                Facebook
              </a>
            </div>
            <p className="mt-10 text-xs text-niebla/60">
              © {new Date().getFullYear()} lávamelo todo — Lavado y detallado a
              domicilio, El Salvador.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
