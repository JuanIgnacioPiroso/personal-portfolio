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
    "coupon-controller": {
      title: "Coupon Controller",
      videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
      techStack: {
        label: "01 / TECH STACK",
        technologies: ["Python 3.10", "SQL Server", "PyInstaller", "Tkinter", "Pandas", "ODBC"],
        description:
          "A desktop application built with Python and Tkinter for the GUI. Uses pyodbc for SQL Server connectivity and Pandas for batch data processing. Packaged with PyInstaller to create a standalone Windows executable that runs without requiring Python installation.",
      },
      keyDecisions: {
        label: "02 / KEY DESIGN DECISIONS",
        content:
          "Opted for Tkinter over heavier frameworks like PyQt for faster startup times and simpler deployment. Implemented a queue-based processing system for batch coupon validation to handle large datasets without freezing the UI. Used threading to keep the interface responsive during database operations.",
      },
      challenges: {
        label: "03 / CHALLENGES & SOLUTIONS",
        content:
          "The biggest challenge was handling SQL Server connection pooling in a desktop environment where connections might be intermittent. Implemented automatic reconnection logic with exponential backoff. Another issue was PyInstaller bundling—resolved dependency issues by carefully managing the spec file and hidden imports.",
      },
      whatDifferent: {
        label: "04 / WHAT I'D DO DIFFERENTLY",
        content:
          "Would consider building a web-based solution instead for easier updates and multi-user access. The desktop approach made sense at the time for offline capability, but modern PWAs could achieve the same goal. Would also add more comprehensive logging for debugging field issues.",
      },
    },
    "portfolio": {
      title: "Personal Portfolio",
      videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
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
    "coupon-controller": {
      title: "Controlador de Cupones",
      videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
      techStack: {
        label: "01 / STACK TECNOLÓGICO",
        technologies: ["Python 3.10", "SQL Server", "PyInstaller", "Tkinter", "Pandas", "ODBC"],
        description:
          "Una aplicación de escritorio construida con Python y Tkinter para la interfaz gráfica. Usa pyodbc para conectividad con SQL Server y Pandas para procesamiento de datos en lotes. Empaquetada con PyInstaller para crear un ejecutable independiente de Windows que corre sin requerir instalación de Python.",
      },
      keyDecisions: {
        label: "02 / DECISIONES DE DISEÑO CLAVE",
        content:
          "Opté por Tkinter sobre frameworks más pesados como PyQt para tiempos de inicio más rápidos y deployment más simple. Implementé un sistema de procesamiento basado en colas para validación de cupones en lote para manejar grandes conjuntos de datos sin congelar la UI. Usé threading para mantener la interfaz responsiva durante operaciones de base de datos.",
      },
      challenges: {
        label: "03 / DESAFÍOS Y SOLUCIONES",
        content:
          "El mayor desafío fue manejar el pooling de conexiones SQL Server en un entorno de escritorio donde las conexiones pueden ser intermitentes. Implementé lógica de reconexión automática con backoff exponencial. Otro problema fue el bundling de PyInstaller—resolví problemas de dependencias manejando cuidadosamente el archivo spec y los imports ocultos.",
      },
      whatDifferent: {
        label: "04 / QUÉ HARÍA DIFERENTE",
        content:
          "Consideraría construir una solución web en su lugar para actualizaciones más fáciles y acceso multi-usuario. El enfoque de escritorio tenía sentido en ese momento por la capacidad offline, pero las PWAs modernas podrían lograr el mismo objetivo. También agregaría logging más comprehensivo para debugging de problemas en campo.",
      },
    },
    "portfolio": {
      title: "Portfolio Personal",
      videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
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

export type ProjectSlug = "fitness-app" | "coupon-controller" | "portfolio"
