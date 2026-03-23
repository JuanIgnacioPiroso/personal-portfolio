export const projectDetails = {
  en: {
    "fitness-app": {
      title: "Fitness App Backend",
      videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
      techStack: {
        label: "01 / TECH STACK",
        technologies: ["Spring Boot", "Java 17", "JWT", "PostgreSQL", "REST API", "Docker", "Maven"],
        description:
          "Built with Spring Boot 3.x for the core framework, leveraging Spring Security with JWT tokens for stateless authentication. PostgreSQL handles all persistent data with proper indexing for fast workout queries. Containerized with Docker for consistent deployments.",
      },
      keyDecisions: {
        label: "02 / KEY DESIGN DECISIONS",
        content:
          "Chose a layered architecture with clear separation between controllers, services, and repositories. Implemented DTOs to decouple API responses from internal entity structures. Used Spring Data JPA with custom repository methods for complex queries. Pagination was added early to handle users with extensive workout histories.",
      },
      challenges: {
        label: "03 / CHALLENGES & SOLUTIONS",
        content:
          "The main challenge was designing the workout logging schema to be flexible enough for different exercise types while maintaining query performance. Solved this with a polymorphic entity design and strategic denormalization for commonly accessed metrics. JWT refresh token rotation was another hurdle—implemented a secure refresh mechanism with token blacklisting.",
      },
      whatDifferent: {
        label: "04 / WHAT I'D DO DIFFERENTLY",
        content:
          "Would add comprehensive integration tests from the start rather than retrofitting them later. Would also consider event sourcing for the workout history to enable better analytics and undo functionality. The current date-time handling could be improved with better timezone support.",
      },
    },
    "portfolio": {
      title: "Personal Portfolio",
      videoUrl: "",
      techStack: {
        label: "01 / TECH STACK",
        technologies: ["Next.js", "TypeScript", "React", "Tailwind", "Framer Motion", "Vercel"],
        description:
          "Built with Next.js App Router and TypeScript to keep the codebase modular and maintainable. Tailwind CSS handles styling with reusable UI primitives, while Framer Motion provides subtle transitions and scroll animations for a polished experience.",
      },
      keyDecisions: {
        label: "02 / KEY DESIGN DECISIONS",
        content:
          "I structured the app around reusable sections and shared contexts for language and theme, reducing duplication across pages. Project data is centralized in translation/detail files so content can evolve quickly without touching presentation logic. Dynamic routing enables dedicated pages per project while keeping a single consistent design system.",
      },
      challenges: {
        label: "03 / CHALLENGES & SOLUTIONS",
        content:
          "One challenge was balancing visual richness with performance. I solved this by keeping animations lightweight and limiting heavy effects to key sections. Another challenge was synchronizing language/theme state across components; context providers with localStorage persistence made behavior predictable and user-friendly.",
      },
      whatDifferent: {
        label: "04 / WHAT I'D DO DIFFERENTLY",
        content:
          "Next iteration would include automated tests for critical UI flows and stronger metadata/SEO per project page. I would also replace placeholder media with final demo clips and add analytics events to understand engagement by section.",
      },
    },
  },
  es: {
    "fitness-app": {
      title: "Fitness App Backend",
      videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
      techStack: {
        label: "01 / STACK TECNOLÓGICO",
        technologies: ["Spring Boot", "Java 17", "JWT", "PostgreSQL", "REST API", "Docker", "Maven"],
        description:
          "Construido con Spring Boot 3.x como framework principal, usando Spring Security con tokens JWT para autenticación sin estado. PostgreSQL maneja toda la persistencia de datos con indexación apropiada para consultas rápidas de entrenamientos. Containerizado con Docker para deployments consistentes.",
      },
      keyDecisions: {
        label: "02 / DECISIONES DE DISEÑO CLAVE",
        content:
          "Elegí una arquitectura en capas con clara separación entre controladores, servicios y repositorios. Implementé DTOs para desacoplar las respuestas de la API de las estructuras internas de entidades. Usé Spring Data JPA con métodos de repositorio personalizados para consultas complejas. La paginación se agregó temprano para manejar usuarios con historiales extensos de entrenamientos.",
      },
      challenges: {
        label: "03 / DESAFÍOS Y SOLUCIONES",
        content:
          "El principal desafío fue diseñar el esquema de registro de entrenamientos para que sea lo suficientemente flexible para diferentes tipos de ejercicios mientras se mantiene el rendimiento de consultas. Lo resolví con un diseño de entidad polimórfica y desnormalización estratégica para métricas de acceso frecuente. La rotación de tokens de refresco JWT fue otro obstáculo—implementé un mecanismo de refresco seguro con lista negra de tokens.",
      },
      whatDifferent: {
        label: "04 / QUÉ HARÍA DIFERENTE",
        content:
          "Agregaría tests de integración comprehensivos desde el inicio en lugar de adaptarlos después. También consideraría event sourcing para el historial de entrenamientos para habilitar mejores análisis y funcionalidad de deshacer. El manejo actual de fecha-hora podría mejorarse con mejor soporte de zonas horarias.",
      },
    },
    "portfolio": {
      title: "Portfolio Personal",
      videoUrl: "",
      techStack: {
        label: "01 / STACK TECNOLÓGICO",
        technologies: ["Next.js", "TypeScript", "React", "Tailwind", "Framer Motion", "Vercel"],
        description:
          "Desarrollado con Next.js App Router y TypeScript para mantener una base de código modular y mantenible. Tailwind CSS se encarga de los estilos con componentes reutilizables, mientras que Framer Motion aporta transiciones sutiles y animaciones al hacer scroll para una experiencia más cuidada.",
      },
      keyDecisions: {
        label: "02 / DECISIONES DE DISEÑO CLAVE",
        content:
          "Organicé la app en secciones reutilizables y contextos compartidos para idioma y tema, reduciendo duplicación entre pantallas. Los datos de proyectos están centralizados en archivos de traducciones/detalle para poder actualizar contenido sin tocar la lógica visual. El enrutado dinámico permite páginas dedicadas por proyecto manteniendo un único sistema de diseño.",
      },
      challenges: {
        label: "03 / DESAFÍOS Y SOLUCIONES",
        content:
          "Un desafío fue equilibrar riqueza visual con rendimiento. Lo resolví manteniendo animaciones livianas y reservando efectos más marcados para secciones clave. Otro punto fue sincronizar idioma/tema entre componentes; los providers con persistencia en localStorage hicieron el comportamiento consistente y predecible.",
      },
      whatDifferent: {
        label: "04 / QUÉ HARÍA DIFERENTE",
        content:
          "En una siguiente iteración agregaría tests automáticos para flujos críticos de UI y mejoraría metadata/SEO por página de proyecto. También reemplazaría los recursos multimedia de prueba por demos finales y sumaría eventos de analítica para medir interacción por sección.",
      },
    },
  },
}

export type ProjectSlug = "fitness-app" | "portfolio"
