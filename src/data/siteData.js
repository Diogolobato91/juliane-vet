export const PHONE_NUMBER_DISPLAY = "(91) 8226-1760";
export const PHONE_NUMBER_RAW = "559182261760";

export const getWhatsAppLink = (customMessage = "") => {
  const defaultMsg = "Olá, Dra. Juliane! Gostaria de tirar dúvidas e agendar um atendimento veterinário domiciliar para o meu pet.";
  const msg = customMessage || defaultMsg;
  return `https://wa.me/${PHONE_NUMBER_RAW}?text=${encodeURIComponent(msg)}`;
};

export const SERVICES = [
  {
    id: 'consultas-caes-gatos',
    title: 'Consultas para cães e gatos',
    description: 'Avaliação clínica completa e acompanhamento individual no conforto da sua casa.',
    icon: 'Stethoscope',
    message: 'Olá, Dra. Juliane! Gostaria de agendar uma consulta domiciliar para meu cão/gato.'
  },
  {
    id: 'pets-nao-convencionais',
    title: 'Atendimento para pets não convencionais',
    description: 'Cuidado direcionado às necessidades específicas de aves, roedores, répteis e outras espécies.',
    icon: 'Feather',
    message: 'Olá, Dra. Juliane! Gostaria de agendar um atendimento para pet não convencional.'
  },
  {
    id: 'vacinacao-prevencao',
    title: 'Vacinação e prevenção',
    description: 'Protocolo vacinal e cuidados preventivos adequados à idade, espécie e rotina do seu pet.',
    icon: 'Syringe',
    message: 'Olá, Dra. Juliane! Gostaria de consultar o protocolo de vacinação para o meu pet.'
  },
  {
    id: 'exames-acompanhamento',
    title: 'Exames e acompanhamento',
    description: 'Coleta de exames laboratoriais, aferição de pressão arterial e eletrocardiograma em domicílio.',
    icon: 'Microscope',
    message: 'Olá, Dra. Juliane! Preciso agendar exames e acompanhamento para o meu pet.'
  },
  {
    id: 'cuidados-terapias',
    title: 'Cuidados e terapias complementares',
    description: 'Curativos, laserterapia (fotobiomodulação) e moxaterapia conforme indicação clínica.',
    icon: 'HeartPulse',
    message: 'Olá, Dra. Juliane! Gostaria de saber mais sobre curativos e terapias complementares.'
  },
  {
    id: 'atestados-microchipagem',
    title: 'Atestados e microchipagem',
    description: 'Emissão de atestado de saúde para viagens e identificação eletrônica segura do seu animal.',
    icon: 'FileCheck',
    message: 'Olá, Dra. Juliane! Gostaria de informações sobre atestado de saúde ou microchipagem.'
  }
];

export const HOME_BENEFITS = [
  {
    icon: 'Home',
    title: 'Mais conforto para o pet',
    description: 'Atendimento no ambiente familiar, evitando o estresse do transporte e de salas de espera.'
  },
  {
    icon: 'HeartHandshake',
    title: 'Atenção individualizada',
    description: 'Tempo dedicado exclusivamente ao seu animal, respeitando o ritmo e a rotina da casa.'
  },
  {
    icon: 'Compass',
    title: 'Orientações claras para o tutor',
    description: 'Explicações objetivas para ajudar você a cuidar da saúde do seu pet com segurança.'
  }
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Conte o que seu pet precisa.',
    icon: 'MessageSquareText'
  },
  {
    step: '02',
    title: 'Consulte a disponibilidade para sua região.',
    icon: 'MapPin'
  },
  {
    step: '03',
    title: 'Agende a visita.',
    icon: 'CalendarClock'
  },
  {
    step: '04',
    title: 'Receba o atendimento em casa.',
    icon: 'Home'
  }
];

export const GALLERY_PLACEHOLDERS = [
  {
    id: 1,
    title: 'Consulta tranquila no lar',
    note: 'Avaliação sem o estresse da clínica'
  },
  {
    id: 2,
    title: 'Cuidado preventivo e vacinação',
    note: 'Proteção aplicada no colo do tutor'
  },
  {
    id: 3,
    title: 'Atenção para felinos',
    note: 'Respeito ao espaço e ao ritmo do gato'
  },
  {
    id: 4,
    title: 'Pets não convencionais',
    note: 'Manejo adequado para cada espécie'
  },
  {
    id: 5,
    title: 'Acompanhamento de rotina',
    note: 'Exames e orientações no conforto de casa'
  },
  {
    id: 6,
    title: 'Cuidado para pets idosos',
    note: 'Mais comodidade sem deslocamentos'
  }
];
