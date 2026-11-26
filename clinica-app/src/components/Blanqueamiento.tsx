import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  whiteningBenefits,
  whiteningRobotPhoto,
  whiteningSealAward,
  whiteningSealYears,
} from "../data/content";
import { fadeUp, staggerContainer } from "../lib/animations";

export default function Blanqueamiento() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="blanqueamiento" className="section-y bg-neutral-light">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-8 md:gap-12 lg:grid-cols-2 lg:gap-24">
          <motion.div
            ref={ref}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={staggerContainer}
          >
            <motion.span
              variants={fadeUp}
              className="text-xs font-medium uppercase tracking-[0.3em] text-secondary"
            >
              Blanqueamiento
            </motion.span>
            <motion.h2
              variants={fadeUp}
              className="mt-4 font-display text-3xl font-bold tracking-tight text-neutral-dark sm:text-4xl lg:text-5xl"
            >
              Lo último en tecnología de blanqueamiento dental
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="mt-6 text-base leading-relaxed text-neutral-medium lg:text-lg"
            >
              El blanqueamiento dental es una excelente opción para mejorar el
              aspecto de su sonrisa y recuperar un tono más luminoso. En Clínica
              Aguer ya está el nuevo robot Polus Advanced Ultra, de Beyond.
            </motion.p>
            <motion.p
              variants={fadeUp}
              className="mt-4 text-base leading-relaxed text-neutral-medium"
            >
              Una dentadura bien cuidada y bien presentada no solo mejora la
              sonrisa: también transmite cuidado, higiene, confianza y
              seguridad. Trabajamos para que cada paciente pueda sentirse
              cómodo y orgulloso de su sonrisa.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-8 flex items-center gap-4 rounded-[20px] bg-white px-6 py-5 shadow-[var(--shadow-soft)]"
            >
              <span className="font-display text-4xl font-bold tracking-tight text-primary">
                10
              </span>
              <p className="text-sm leading-relaxed text-neutral-medium">
                minutos. En solo ese tiempo, su sonrisa puede cambiar.
              </p>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="mt-6 flex items-center justify-center gap-4 lg:justify-start"
            >
              <img
                src={whiteningSealYears}
                alt="Dental Advisor: 15 años"
                className="h-28 w-28 object-contain sm:h-32 sm:w-32"
              />
              <img
                src={whiteningSealAward}
                alt="Dental Advisor Top Award Winner 2011-2025"
                className="h-28 w-28 object-contain sm:h-32 sm:w-32"
              />
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden rounded-[20px] shadow-[var(--shadow-soft)]"
          >
            <img
              src={whiteningRobotPhoto}
              alt="Robot Polus Advanced Ultra para blanqueamiento dental"
              className="aspect-[4/5] w-full object-cover object-center"
            />
          </motion.div>
        </div>

        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={staggerContainer}
          className="section-gap grid gap-4 sm:grid-cols-3 sm:gap-6 lg:gap-8"
        >
          {whiteningBenefits.map((benefit) => (
            <motion.article
              key={benefit.title}
              variants={fadeUp}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className="rounded-[20px] bg-white p-8 shadow-[var(--shadow-soft)] transition-shadow hover:shadow-[var(--shadow-hover)]"
            >
              <h3 className="font-display text-lg font-semibold text-neutral-dark">
                {benefit.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-medium">
                {benefit.text}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
