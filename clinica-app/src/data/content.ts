export const logo = "/imagenes/logo.jpg";
export const itiviLogo = "/imagenes/itivi-logo.png";
export const teamPhoto = "/imagenes/odontologos.jpg";
export const coverPhoto = "/imagenes/portada.jpg";
export const coverPhotoMobile = "/imagenes/portada-chica.jpg";
export const mainConsultoryPhoto = "/imagenes/consultorioprincipal.png";
export const receptionPhoto = "/imagenes/secretaria.jpeg";
export const whiteningRobotPhoto = "/imagenes/robot-blanqueamiento.jpg";
export const whiteningSealYears = "/imagenes/sello-15-anos.png";
export const whiteningSealAward = "/imagenes/sello-top-award.png";

export const navLinks = [
  { label: "La Clínica", href: "#clinica" },
  { label: "Equipo", href: "#equipo" },
  { label: "Filosofía", href: "#filosofia" },
  { label: "Instalaciones", href: "#instalaciones" },
  { label: "Tratamientos", href: "#tratamientos" },
  { label: "Contacto", href: "#contacto" },
];

export type Professional = {
  name: string;
  role: string;
  description: string;
  photo?: string;
};

export const professionals: Professional[] = [
  {
    name: "Od. Pablo Aguer",
    role: "Director · Implantología, prótesis y ortodoncia",
    description:
      "Con una trayectoria de más de 30 años, dedicada a la excelencia clínica. Especializado en implantología, prótesis y ortodoncia utilizando la última tecnología en odontología digital.",
  },
  {
    name: "Od. Matías Ponti",
    role: "Especialista en endodoncia",
    description:
      "Comprometido con brindar tratamientos de alta calidad, combina precisión técnica y alta tecnología, para brindar excelentes resultados.",
  },
  {
    name: "Dra. María Eugenia Ferrari",
    role: "Odontopediatría, ortopedia y odontología en general en adultos",
    description:
      "Odontóloga especialista en odontopediatría, ortopedia y odontología en general en adultos. Brinda una atención cercana y cuidadosa, creando un ambiente de confianza en cada consulta.",
    photo: "/imagenes/maria-eugenia-ferrari.jpg",
  },
];

export const clinicValues = [
  {
    title: "Atención personalizada",
    text: "Cada paciente recibe un plan de tratamiento adaptado a sus necesidades, con tiempo y dedicación en cada consulta.",
  },
  {
    title: "Compromiso profesional",
    text: "Rigor clínico y ética profesional como pilares de cada decisión y procedimiento que realizamos.",
  },
  {
    title: "Formación continua",
    text: "Actualización permanente en técnicas y avances odontológicos para ofrecer siempre los mejores estándares.",
  },
  {
    title: "Calidad humana",
    text: "Un trato cercano, respetuoso y transparente que transforma la experiencia de atención en algo genuino.",
  },
];

export const facilities = [
  {
    title: "Consultorio 1",
    description:
      "Un espacio amplio y luminoso con equipamiento digital de última generación para diagnóstico y tratamiento.",
    image: "/imagenes/consultorio1.jpeg",
  },
  {
    title: "Consultorio 2",
    description:
      "Un entorno cálido para conversar, planificar tratamientos y recibir atención personalizada.",
    image: "/imagenes/consultorio2.jpeg",
  },
  {
    title: "Consultorio 3",
    description:
      "Tecnología clínica avanzada en un ambiente higiénico, cómodo y pensado para su tranquilidad.",
    image: "/imagenes/consultorio3Nuevo.jpeg",
  },
];

export const whiteningBenefits = [
  {
    title: "Indoloro",
    text: "Un tratamiento pensado para que se sienta cómodo durante toda la sesión.",
  },
  {
    title: "Sin sensibilidad",
    text: "Tecnología orientada a un tono más luminoso, cuidando la sensibilidad dental.",
  },
  {
    title: "Resultados sorprendentes",
    text: "Una sonrisa más luminosa, con un cambio que puede notarse en la sesión.",
  },
];

export const treatments = [
  { title: "Alineadores", image: "/imagenes/alineadores.jpg" },
  { title: "Blanqueamiento dental", image: "/imagenes/blanqueamiento-dental.jpg" },
  { title: "Brackets estéticos", image: "/imagenes/brackets-esteticos.jpg" },
  { title: "Brackets metálicos", image: "/imagenes/brackets-metalicos.jpg" },
  { title: "Corona dental", image: "/imagenes/corona-dental.jpg" },
  { title: "Endodoncia", image: "/imagenes/endodoncia.jpg" },
  { title: "Implante dental", image: "/imagenes/implante-dental.jpg" },
  { title: "Operatoria", image: "/imagenes/operatoria.jpg" },
  { title: "Placa de relajación", image: "/imagenes/placa-relajacion.jpg" },
  { title: "Prótesis dental", image: "/imagenes/protesis-dental.jpg" },
];

export const contactInfo = {
  address: "España 416, San Nicolás de los Arroyos, Buenos Aires",
  whatsapp: "336 4379169",
  phone: "336 4421631",
  hours: "Lunes a viernes · 8 a 19 hs",
  urgencias: "336 421 2219",
  mapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6666.471864875635!2d-60.2170457!3d-33.3387855!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95b767842b3e9269%3A0xebf9b282d4f37139!2sClinica%20Dental%20Aguer!5e0!3m2!1ses-419!2sar!4v1781805807491!5m2!1ses-419!2sar",
  mapsLink: "https://maps.google.com/?q=Clinica+Dental+Aguer+España+416+San+Nicolás",
};
