<template>
  <section class="college-section college-governance">
    <header class="college-governance__masthead">
      <div>
        <p class="college-section__eyebrow">Agenda Institucional 2020 · Comunidad educativa</p>
        <h2>Gobierno escolar.</h2>
      </div>
      <span class="college-governance__mark" aria-hidden="true">04</span>
    </header>

    <p class="college-section__lead">
      La Agenda Institucional 2020 describe los órganos de dirección,
      participación, evaluación y convivencia que organizan la vida escolar.
      Explora cada apartado para conocer sus responsabilidades y composición.
    </p>

    <div class="college-governance__highlight">
      <span>PARTICIPACIÓN · CONVIVENCIA · CORRESPONSABILIDAD</span>
      <p>
        Estudiantes, familias y docentes aportan ideas, eligen representantes
        y construyen acuerdos para acompañar los procesos académicos y la
        convivencia.
      </p>
    </div>

    <div class="college-governance__section-head">
      <div>
        <p class="college-section__eyebrow">Organización y responsabilidades</p>
        <h3>Órganos de participación escolar</h3>
      </div>
      <span aria-hidden="true">01 — 07</span>
    </div>

    <div class="college-governance__body-list">
      <details
        v-for="body in governingBodies"
        :key="body.title"
        class="college-accordion"
      >
        <summary>{{ body.title }}</summary>
        <div class="college-accordion__body">
          <p>{{ body.description }}</p>
          <template v-if="body.functions.length">
            <h4>Funciones</h4>
            <ol>
              <li v-for="(item, index) in body.functions" :key="`${body.title}-function-${index}`">
                {{ item }}
              </li>
            </ol>
          </template>
          <template v-if="body.members.length">
            <h4>{{ body.membersTitle || "Integrantes según la agenda" }}</h4>
            <ul>
              <li v-for="(member, index) in body.members" :key="`${body.title}-member-${index}`">
                {{ member }}
              </li>
            </ul>
          </template>
          <p v-if="body.note" class="college-accordion__note">{{ body.note }}</p>
        </div>
      </details>
    </div>

    <p class="college-source-note">
      Esta estructura se organizó a partir de la Agenda Institucional 2020.
      Algunas frases del documento original requieren cotejo; los integrantes
      y funciones pueden actualizarse por decisión institucional.
    </p>
  </section>
</template>

<script>
const governingBodies = [
  {
    title: "Consejo Directivo",
    description:
      "Instancia de participación de la comunidad educativa descrita como responsable de tomar decisiones, resolver conflictos y adoptar el reglamento institucional y el plan anual.",
    functions: [
      "Tomar decisiones para el funcionamiento de la institución.",
      "Servir de mediador entre docentes y estudiantes.",
      "Adoptar el Manual de Convivencia.",
      "Asumir la defensa y garantía de los derechos de la comunidad educativa cuando alguno de sus miembros se sienta afectado.",
      "Defender y garantizar los derechos de la comunidad educativa.",
      "Establecer estímulos y sanciones para el buen funcionamiento institucional.",
      "Fomentar el deporte y la cultura.",
      "Servir como órgano consultor en la revisión de la propuesta del PEI.",
      "Estudiar el currículo y proponer los ajustes necesarios para su mejoramiento.",
      "Organizar el plan de estudios y orientar su ejecución.",
      "Participar en la evaluación institucional anual.",
      "Cumplir las demás funciones asignadas a la Rectoría."
    ],
    members: [
      "La rectora.",
      "Dos representantes de los docentes.",
      "Dos representantes de los padres de familia.",
      "Un representante de los estudiantes de último grado que cumpla las condiciones académicas y comportamentales institucionales.",
      "Un representante de los exalumnos.",
      "Un representante del sector productivo."
    ],
    note:
      "La Agenda 2020 recomienda cotejar con el original la redacción de una de las funciones consultivas."
  },
  {
    title: "Consejo Académico",
    description:
      "Instancia encargada de orientar el trabajo pedagógico, las tendencias educativas y los principios curriculares para fortalecer la calidad de la educación.",
    functions: [
      "Estudiar y proponer modificaciones o ajustes al currículo.",
      "Organizar el plan de estudios.",
      "Participar en la evaluación institucional anual del desempeño escolar.",
      "Organizar horarios y cronogramas escolares.",
      "Asesorar al Consejo Directivo en la revisión de propuestas pedagógicas del PEI.",
      "Cumplir las funciones complementarias atribuidas por el PEI.",
      "Diseñar, implementar y evaluar el modelo pedagógico."
    ],
    members: [
      "La rectora.",
      "Un representante de cada área del plan de estudios.",
      "El coordinador académico.",
      "El orientador escolar."
    ]
  },
  {
    title: "Comisión de Evaluación y Promoción",
    description:
      "Instancia que analiza situaciones de desempeño académico, formula estrategias de apoyo y estudia los casos de promoción.",
    functions: [
      "Valorar la situación académica y proponer planes de mejora para alcanzar los logros.",
      "Valorar el comportamiento social de los estudiantes.",
      "Aplicar estímulos y sanciones.",
      "Atender casos de reprobación y decidir sobre la promoción de estudiantes con dificultades.",
      "Estudiar los casos que podrían ser candidatos a promoción anticipada."
    ],
    members: [
      "La rectora.",
      "La coordinadora de disciplina.",
      "El director de grupo.",
      "El docente del área.",
      "El personero o la personera.",
      "El psicólogo o la psicóloga.",
      "Un representante de los padres de familia."
    ],
    note:
      "La descripción y el punto sobre promoción anticipada se transcribieron de fragmentos señalados como poco legibles."
  },
  {
    title: "Comité de Convivencia",
    description:
      "Espacio de diálogo, conciliación y construcción de acuerdos que busca cuidar los derechos y el debido proceso dentro de la comunidad educativa.",
    functions: [
      "Asesorar en el cumplimiento de las normas de convivencia y acordar mecanismos para su aplicación.",
      "Analizar casos especiales relacionados con el Manual de Convivencia.",
      "Realizar actividades que promuevan la convivencia.",
      "Divulgar los derechos fundamentales, los derechos de la niñez y las garantías de la comunidad.",
      "Desarrollar foros y talleres con la comunidad educativa.",
      "Promover la articulación con entidades y programas de convivencia y resolución pacífica de conflictos.",
      "Instalar un comité de conciliación cuando la comunidad educativa lo solicite.",
      "Designar a la persona conciliadora.",
      "Identificar, documentar, analizar y atender conflictos entre integrantes de la comunidad educativa.",
      "Hacer seguimiento al Manual de Convivencia y presentar los informes correspondientes."
    ],
    members: [
      "La rectora, quien preside el comité.",
      "La orientadora escolar.",
      "El coordinador o la coordinadora de convivencia.",
      "El presidente del Consejo de Estudiantes.",
      "El presidente del Consejo de Padres de Familia.",
      "El personero o la personera estudiantil.",
      "Un docente que lidere procesos o estrategias de convivencia."
    ],
    note:
      "La agenda indica que el comité puede invitar, con voz pero sin voto, a integrantes de la comunidad que ayuden a aclarar los hechos."
  },
  {
    title: "Consejo de Estudiantes",
    description:
      "Organismo de participación estudiantil que promueve y protege los derechos y deberes académicos y de convivencia.",
    functions: [
      "Elegir al representante de los estudiantes ante el Consejo Directivo.",
      "Invitar a sus deliberaciones a estudiantes que presenten ideas.",
      "Ser portavoz de las inquietudes estudiantiles.",
      "Promover el cumplimiento de los derechos y deberes de los estudiantes.",
      "Atender las sugerencias e inquietudes de sus compañeros.",
      "Compartir con cada curso las conclusiones de las reuniones."
    ],
    members: ["Un representante de los estudiantes de cada curso."],
    membersTitle: "Organización descrita",
    note: "La agenda enumera los cargos de presidente, vicepresidente, secretario y vocales."
  },
  {
    title: "Personero o personera estudiantil",
    description:
      "Estudiante del último grado ofrecido por la institución, encargado de promover los derechos y deberes estudiantiles establecidos en las normas y el Manual de Convivencia.",
    functions: [
      "Promover el cumplimiento de los derechos y deberes de los estudiantes.",
      "Recibir y evaluar quejas cuando se considere que un derecho ha sido afectado.",
      "Promover el conocimiento y cumplimiento del Manual de Convivencia.",
      "Acudir al Consejo Directivo cuando considere necesario apelar decisiones relacionadas con las peticiones presentadas.",
      "Ayudar a conciliar conflictos entre integrantes de la comunidad.",
      "Promover iniciativas de convivencia pacífica y bienestar estudiantil."
    ],
    members: [],
    note:
      "La transcripción señala que es elegido por la institución; el archivo recomienda confirmar si el original indica elección por parte de los estudiantes."
  },
  {
    title: "Consejo de Padres de Familia",
    description:
      "Órgano conformado en la asamblea de padres para promover la participación de las familias en el proceso pedagógico y el bienestar de los estudiantes.",
    functions: [
      "Apoyar y evaluar la gestión institucional.",
      "Proponer y desarrollar programas de bienestar.",
      "Acompañar actividades curriculares y extracurriculares.",
      "Promover programas de formación para las familias.",
      "Servir de enlace de comunicación entre las familias y el colegio.",
      "Participar en reuniones y actividades del consejo."
    ],
    members: ["Un representante de los padres de familia por cada curso."]
  }
];

export default {
  name: "ColegioGobierno",
  data() {
    return { governingBodies };
  }
};
</script>
