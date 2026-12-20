import PublicInfoPage from "@/components/legal/PublicInfoPage";

export const metadata = {
  title: "Contacto | KuaaPy",
  description: "Contactá a Ezequiel Vargas para consultas y soporte de KuaaPy.",
};

const sections = [
  {
    title: "Responsable de KuaaPy",
    paragraphs: [
      "Ezequiel Vargas administra y desarrolla KuaaPy como persona física en Paraguay. Podés comunicarte para consultas generales, asistencia técnica y solicitudes sobre privacidad."
    ]
  },
  {
    title: "Canales de contacto",
    paragraphs: [
      "Podés llamar al 0986 346 921 o escribir a aulaconectapy@gmail.com. Para cuestiones técnicas, describí el problema sin incluir contraseñas ni otros datos sensibles."
    ],
    email: "aulaconectapy@gmail.com",
    phone: "0986 346 921"
  },
  {
    title: "¿En qué podemos ayudarte?",
    items: [
      "Dudas sobre acceso y funcionamiento del sistema.",
      "Reporte de fallos y problemas técnicos.",
      "Consultas de instituciones educativas.",
      "Sugerencias para mejorar las funcionalidades.",
      "Solicitudes de privacidad, acceso, rectificación o eliminación de datos personales.",
      "Notificación de posibles incidentes de seguridad."
    ]
  },
  {
    title: "Privacidad y seguridad",
    paragraphs: [
      "Para evitar riesgos, no envíes contraseñas, claves de respaldo, tokens ni registros académicos sensibles por correo o mensajería sin un canal seguro. Si tu solicitud afecta datos gestionados por una institución educativa, puede ser necesaria su intervención."
    ]
  }
];

export default function ContactoPage() {
  return <PublicInfoPage eyebrow="Ayuda y soporte" title="Contacto" intro="Estamos para ayudarte a usar KuaaPy de manera segura y eficiente." sections={sections} />;
}
