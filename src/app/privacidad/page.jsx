import PublicInfoPage from "@/components/legal/PublicInfoPage";

export const metadata = {
  title: "Política de Privacidad | KuaaPy",
  description: "Información sobre el tratamiento de datos personales y la privacidad en KuaaPy Gestión Escolar.",
};

const sections = [
  {
    title: "1. Responsable y ámbito",
    paragraphs: [
      "KuaaPy es una plataforma de gestión escolar desarrollada y administrada técnicamente por Ezequiel Vargas, persona física en Paraguay. Para consultas sobre privacidad puede escribir a aulaconectapy@gmail.com o llamar al 0986 346 921.",
      "Cuando una institución educativa utiliza KuaaPy, puede determinar qué información incorpora y para qué fines educativos la utiliza. La institución y el administrador de KuaaPy asumen las responsabilidades que correspondan a sus funciones y acuerdos aplicables."
    ]
  },
  {
    title: "2. Datos que se tratan",
    paragraphs: ["Según los módulos habilitados y la información ingresada, KuaaPy puede tratar:"],
    items: [
      "Datos de usuarios: nombre, apellido, correo, identificadores, perfil o rol y credenciales protegidas.",
      "Datos de estudiantes y sus vínculos institucionales, tales como identificación, curso o grado.",
      "Registros de asistencia, planificación, tareas, evaluaciones, calificaciones, seguimiento pedagógico e informes.",
      "Datos de instituciones, usuarios autorizados y configuraciones de acceso.",
      "Información técnica necesaria para prestar el servicio, gestionar sesiones, diagnosticar errores y reforzar la seguridad, cuando esas funciones estén habilitadas."
    ]
  },
  {
    title: "3. Para qué se utilizan",
    items: [
      "Prestar los servicios de gestión escolar y administrar usuarios y permisos.",
      "Registrar y consultar información académica y administrativa autorizada.",
      "Facilitar planificación, seguimiento e informes institucionales.",
      "Mantener, actualizar y proteger el sistema; investigar fallos e incidentes.",
      "Realizar copias de seguridad y recuperación de datos cuando esas funciones estén habilitadas.",
      "Atender solicitudes y obligaciones legales aplicables."
    ],
    paragraphs: ["Los datos escolares no se venden a terceros ni se emplean con fines publicitarios por KuaaPy."]
  },
  {
    title: "4. Información de menores de edad",
    paragraphs: [
      "La plataforma puede contener datos personales de niños, niñas y adolescentes. Las instituciones deben gestionar esa información para finalidades educativas legítimas, con las autorizaciones y salvaguardas que correspondan. El acceso debe limitarse a usuarios con funciones institucionales autorizadas."
    ]
  },
  {
    title: "5. Servicios de infraestructura y transferencias",
    paragraphs: [
      "Para operar KuaaPy pueden intervenir MongoDB Atlas (base de datos), Render (servicios de servidor), Netlify (sitio web) y Google Drive (respaldo de archivos cifrados, cuando está habilitado). Sus servidores pueden encontrarse fuera de Paraguay. El acceso de cada proveedor depende de la tecnología utilizada y sus condiciones de servicio."
    ]
  },
  {
    title: "6. Google Drive y copias de seguridad",
    paragraphs: [
      "KuaaPy Backup Service emplea el alcance OAuth drive.file para crear y gestionar archivos específicos utilizados por la aplicación. No se solicita acceso general al contenido personal de Google Drive.",
      "El mecanismo de respaldo probado cifra los archivos mediante AES-256-GCM antes de almacenarlos en Google Drive. La restauración requiere la clave de cifrado correspondiente. La programación periódica, conservación y copia adicional de respaldos dependerán de las funciones efectivamente habilitadas y no deben darse por activas solo por estar descritas aquí."
    ]
  },
  {
    title: "7. Seguridad",
    paragraphs: [
      "Se aplican controles técnicos orientados a proteger la información, como restricciones de acceso y mecanismos de respaldo cifrado. La seguridad se revisa de forma continua; ningún sistema puede garantizar ausencia absoluta de incidentes. Ante un incidente se evaluarán las medidas y comunicaciones que correspondan."
    ]
  },
  {
    title: "8. Quién puede acceder a los datos",
    paragraphs: [
      "La información puede ser accesible por los usuarios institucionales autorizados según su rol, por el personal técnico cuando sea necesario y esté permitido, por proveedores que hacen posible el servicio y por autoridades cuando exista obligación legal. No se divulgan datos escolares para fines ajenos al servicio sin base adecuada."
    ]
  },
  {
    title: "9. Conservación y eliminación",
    paragraphs: [
      "Los datos se conservan mientras sean necesarios para la finalidad educativa, administrativa o legal correspondiente. Las solicitudes de eliminación se evaluarán junto con la institución responsable, si corresponde. Los respaldos cifrados pueden conservar temporalmente información eliminada de la base activa hasta el vencimiento de su período de retención; dicho período debe definirse en la configuración operativa."
    ]
  },
  {
    title: "10. Derechos y solicitudes",
    paragraphs: [
      "Los titulares de los datos y sus representantes legales pueden solicitar información, acceso, corrección, actualización o eliminación, según los derechos reconocidos por la normativa aplicable. Cuando la institución educativa controle los datos, podrá requerirse su intervención. Podrá solicitarse verificación razonable de identidad antes de atender la solicitud."
    ],
    email: "aulaconectapy@gmail.com"
  },
  {
    title: "11. Cookies y sesiones",
    paragraphs: [
      "La plataforma puede utilizar almacenamiento local, cookies o tecnologías necesarias para autenticación, sesiones y operación. Si se añaden herramientas de analítica o seguimiento no esenciales, se informará su uso y se aplicarán las medidas que correspondan."
    ]
  },
  {
    title: "12. Cambios y contacto",
    paragraphs: [
      "Esta política puede actualizarse cuando cambien los servicios, los proveedores, los controles de seguridad o los requisitos legales. La versión vigente estará disponible en esta página. Responsable técnico: Ezequiel Vargas, Paraguay."
    ],
    email: "aulaconectapy@gmail.com",
    phone: "0986 346 921"
  }
];

export default function PrivacidadPage() {
  return <PublicInfoPage eyebrow="Información legal" title="Política de Privacidad" intro="Cómo se utiliza, protege y administra la información personal en KuaaPy – Gestión Escolar Inteligente." sections={sections} updated="20 de diciembre de 2026" />;
}
