import PublicInfoPage from "@/components/legal/PublicInfoPage";

export const metadata = {
  title: "Términos de Uso | KuaaPy",
  description: "Condiciones de utilización de KuaaPy, plataforma de gestión escolar.",
};

const sections = [
  {
    title: "1. Ámbito y aceptación",
    paragraphs: [
      "KuaaPy es una plataforma de gestión escolar administrada por Ezequiel Vargas, persona física en Paraguay. Estos términos describen las condiciones generales de acceso y utilización. Los acuerdos particulares con instituciones educativas y las normas legales obligatorias prevalecerán cuando corresponda.",
      "El uso de la plataforma debe realizarse con autorización de la institución o del responsable de la cuenta."
    ]
  },
  {
    title: "2. Funciones del sistema",
    paragraphs: ["Según la configuración institucional, KuaaPy permite gestionar actividades escolares, planificación, estudiantes, tareas, asistencia, evaluaciones, seguimiento académico, informes y usuarios. La disponibilidad de los módulos puede variar."]
  },
  {
    title: "3. Cuentas y responsabilidades de usuarios",
    items: [
      "Acceder únicamente mediante cuentas y permisos autorizados.",
      "Mantener las credenciales en privado y comunicar cualquier uso sospechoso.",
      "No consultar, alterar, exportar, divulgar ni eliminar datos sin autorización.",
      "No intentar vulnerar la seguridad, introducir código malicioso ni utilizar el sistema para fines ilícitos.",
      "Mantener un uso respetuoso y adecuado al entorno educativo."
    ]
  },
  {
    title: "4. Responsabilidades institucionales",
    paragraphs: [
      "Cada institución educativa debe gestionar los permisos y la legitimidad de la información que registra, verificar la exactitud de los datos y cumplir sus responsabilidades respecto a estudiantes, familiares, docentes y registros oficiales. KuaaPy proporciona herramientas tecnológicas y no reemplaza el criterio o las obligaciones de la institución."
    ]
  },
  {
    title: "5. Datos y propiedad de la información",
    paragraphs: [
      "El ingreso de datos académicos o institucionales en KuaaPy no transfiere su propiedad al administrador de la plataforma. Los derechos sobre la información corresponden a sus titulares y responsables conforme a la normativa y los acuerdos aplicables.",
      "El tratamiento de datos personales se explica en la Política de Privacidad disponible en https://kuaapy.netlify.app/privacidad."
    ]
  },
  {
    title: "6. Seguridad y respaldos",
    paragraphs: [
      "KuaaPy aplica medidas de seguridad y mantiene un proceso de mejora de sus controles. Se ha probado un mecanismo de generación y restauración de copias cifradas; la programación periódica de respaldos, retención y disponibilidad de copias adicionales dependerán de la configuración efectivamente habilitada.",
      "Las instituciones y usuarios deben avisar sobre accesos no autorizados o incidentes detectados."
    ]
  },
  {
    title: "7. Disponibilidad, mantenimiento y cambios",
    paragraphs: [
      "El servicio puede presentar interrupciones por mantenimiento, actualizaciones, incidentes o fallos de proveedores y conectividad. Se procurará informar las interrupciones planificadas cuando resulte posible. Las funciones pueden evolucionar para mejorar la plataforma."
    ]
  },
  {
    title: "8. Propiedad intelectual",
    paragraphs: [
      "El nombre, los diseños y el software de KuaaPy están protegidos por los derechos que correspondan a sus titulares. El acceso al servicio no autoriza la reproducción o comercialización no permitida de sus componentes. Los componentes de terceros conservan sus propias licencias."
    ]
  },
  {
    title: "9. Suspensión de acceso",
    paragraphs: [
      "Podrá suspenderse una cuenta por riesgos de seguridad, uso indebido, solicitud legítima de la institución o finalización de la relación de servicio, de acuerdo con los derechos y obligaciones aplicables. Se adoptarán medidas razonables para proteger la información."
    ]
  },
  {
    title: "10. Responsabilidad y legislación",
    paragraphs: [
      "KuaaPy procura operar con diligencia razonable, pero no garantiza ausencia total de fallos. La responsabilidad por incidentes y daños se determinará de acuerdo con los hechos, acuerdos y la legislación vigente; estos términos no excluyen derechos que la ley considere irrenunciables.",
      "Estos términos se interpretan de acuerdo con las leyes aplicables de la República del Paraguay, sin perjuicio de otras normas obligatorias que correspondan."
    ]
  },
  {
    title: "11. Modificaciones y contacto",
    paragraphs: [
      "Los términos podrán actualizarse por cambios técnicos, operativos o legales. Las modificaciones se publicarán en este sitio y se comunicarán cuando corresponda. Responsable: Ezequiel Vargas."
    ],
    email: "aulaconectapy@gmail.com",
    phone: "0986 346 921"
  }
];

export default function TerminosPage() {
  return <PublicInfoPage eyebrow="Información legal" title="Términos y Condiciones de Uso" intro="Condiciones generales para el uso responsable de la plataforma KuaaPy." sections={sections} updated="20 de diciembre de 2026" />;
}
