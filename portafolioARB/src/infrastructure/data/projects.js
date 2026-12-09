export const projects = {
  index: '05 / PROYECTOS',
  title: 'Del concepto al resultado.',
  subtitle: 'Proyectos de productividad, comercio electrónico y gestión de viajes.',
  githubUrl: 'https://github.com/AlexisRodB',
  items: [
    {
      number: '01',
      title: 'HouskyTask',
      description:
        'Organiza pendientes, tareas en curso y fechas de entrega desde un solo espacio, con calendario y tablero visual.',
      stack: 'Productividad · Gestión de tareas',
      accent: 'cyan',
      preview: {
        src: '/assets/projects/houskytask.png',
        alt: 'Panel de HouskyTask con tareas, entregas y calendario.',
      },
      links: [
        { label: 'Frontend', url: 'https://github.com/AlexisRodB/HouskyTask.git' },
        { label: 'Backend', url: 'https://github.com/AlexisRodB/houskytask-api.git' },
      ],
    },
    {
      number: '02',
      title: 'E-commerce Chevignon',
      description:
        'Experiencia de comercio electrónico desarrollada en entorno laboral para explorar el catálogo de Chevignon y descubrir sus colecciones.',
      stack: 'Comercio electrónico · Entorno laboral',
      accent: 'violet',
      preview: {
        src: '/assets/projects/chevignon.png',
        alt: 'Catálogo de productos de la tienda Chevignon.',
      },
      links: [{ label: 'Frontend', url: 'https://github.com/AlexisRodB/react-chevignon.git' }],
    },
    {
      number: '03',
      title: 'Pasión Viajera',
      description:
        'Gestor de reservas para una agencia de viajes, pensado para consultar destinos y dar seguimiento a cada viaje.',
      stack: 'Turismo · Reservas',
      accent: 'cyan',
      preview: {
        src: '/assets/projects/pasion-viajera.png',
        alt: 'Página principal de Pasión Viajera con destinos y opciones para explorar viajes.',
      },
      links: [
        {
          label: 'Frontend',
          url: 'https://github.com/SebastianGarcia333/Proyecto_Gestion_de_reservas.git',
        },
        {
          label: 'Backend',
          url: 'https://github.com/Jonathan-DLC/pasion-viajera-backend.git',
        },
      ],
    },
  ],
};