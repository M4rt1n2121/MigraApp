export const homeItems = [
  {
    icon: 'map',
    title: {
      es: 'Mapa de Servicios',
      pt: 'Mapa de Serviços',
      en: 'Services Map',
      fr: 'Carte des Services',
      zh: '服务地图'
    },
    description: {
      es: 'Encuentra hospitales, refugios, comedores y oficinas públicas cerca de tu ubicación',
      pt: 'Encontre hospitais, abrigos, refeitórios e escritórios públicos perto de sua localização',
      en: 'Find hospitals, shelters, dining rooms and public offices near your location',
      fr: 'Trouvez des hôpitaux, des refuges, des cantines et des bureaux publics près de votre emplacement',
      zh: '在您的位置附近找到医院、庇护所、食堂和公共办公室'
    },
    action: () => console.log('Acceder al mapa')
  },
  {
    icon: 'directions_bus',
    title: {
      es: 'Migra Móvil',
      pt: 'Migra Móvel',
      en: 'Migra Mobile',
      fr: 'Migra Mobile',
      zh: '移民移动服务'
    },
    description: {
      es: 'Consulta la ubicación en tiempo real del Migra Móvil y agenda tu turno',
      pt: 'Consulte a localização em tempo real do Migra Móvel e agende seu turno',
      en: 'Check the real-time location of the Migra Mobile and schedule your appointment',
      fr: 'Consultez la localisation en temps réel du Migra Mobile et planifiez votre rendez-vous',
      zh: '查看移民移动服务的实时位置并预约您的时间'
    },
    action: () => console.log('Ver Migra Móvil')
  },
  {
    icon: 'school',
    title: {
      es: 'Educación',
      pt: 'Educação',
      en: 'Education',
      fr: 'Éducation',
      zh: '教育'
    },
    description: {
      es: 'Información sobre inscripciones escolares, programas de educación y apoyo',
      pt: 'Informações sobre matrículas escolares, programas de educação e apoio',
      en: 'Information about school enrollment, education programs and support',
      fr: 'Informations sur les inscriptions scolaires, les programmes éducatifs et le soutien',
      zh: '关于学校注册、教育计划和支持的信息'
    },
    action: () => console.log('Acceder a educación')
  },
  {
    icon: 'local_hospital',
    title: {
      es: 'Salud',
      pt: 'Saúde',
      en: 'Health',
      fr: 'Santé',
      zh: '健康'
    },
    description: {
      es: 'Acceso a servicios de salud, emergencias y programas de vacunación',
      pt: 'Acesso a serviços de saúde, emergências e programas de vacinação',
      en: 'Access to health services, emergencies and vaccination programs',
      fr: 'Accès aux services de santé, aux urgences et aux programmes de vaccination',
      zh: '获取医疗服务、紧急情况和疫苗接种计划'
    },
    action: () => console.log('Acceder a salud')
  },
  {
    icon: 'family_restroom',
    title: {
      es: 'Apoyo Familiar',
      pt: 'Apoio Familiar',
      en: 'Family Support',
      fr: 'Soutien Familial',
      zh: '家庭支持'
    },
    description: {
      es: 'Programas de apoyo para familias, niños y cuidado infantil',
      pt: 'Programas de apoio para famílias, crianças e cuidados infantis',
      en: 'Support programs for families, children and child care',
      fr: 'Programmes de soutien pour les familles, les enfants et la garde d\'enfants',
      zh: '为家庭、儿童和育儿提供支持计划'
    },
    action: () => console.log('Acceder a apoyo familiar')
  },
  {
    icon: 'work',
    title: {
      es: 'Empleo',
      pt: 'Emprego',
      en: 'Employment',
      fr: 'Emploi',
      zh: '就业'
    },
    description: {
      es: 'Oportunidades laborales, capacitación y asesoramiento para migrantes',
      pt: 'Oportunidades de trabalho, capacitação e aconselhamento para migrantes',
      en: 'Job opportunities, training and counseling for migrants',
      fr: 'Opportunités d\'emploi, formation et conseils pour les migrants',
      zh: '为移民提供工作机会、培训和咨询'
    },
    action: () => console.log('Acceder a empleo')
  }
];

export const servicesItems = [
  {
    icon: 'local_hospital',
    title: {
      es: 'Hospitales',
      pt: 'Hospitais',
      en: 'Hospitals',
      fr: 'Hôpitaux',
      zh: '医院'
    },
    description: {
      es: 'Centros de salud y hospitales públicos disponibles las 24 horas',
      pt: 'Centros de saúde e hospitais públicos disponíveis 24 horas',
      en: 'Health centers and public hospitals available 24 hours',
      fr: 'Centres de santé et hôpitaux publics disponibles 24 heures sur 24',
      zh: '24小时可用的医疗中心和公立医院'
    }
  },
  {
    icon: 'restaurant',
    title: {
      es: 'Comedores',
      pt: 'Refeitórios',
      en: 'Dining Rooms',
      fr: 'Cantines',
      zh: '食堂'
    },
    description: {
      es: 'Lugares donde puedes acceder a alimentación gratuita o a bajo costo',
      pt: 'Locais onde você pode acessar alimentación gratuita ou de baixo custo',
      en: 'Places where you can access free or low-cost food',
      fr: 'Lieux où vous pouvez accéder à une alimentation gratuite ou à faible coût',
      zh: '您可以获得免费或低成本食物的地方'
    }
  },
  {
    icon: 'night_shelter',
    title: {
      es: 'Refugios',
      pt: 'Abrigos',
      en: 'Shelters',
      fr: 'Refuges',
      zh: '庇护所'
    },
    description: {
      es: 'Alojamiento temporal para personas en situación de vulnerabilidad',
      pt: 'Acomodação temporária para pessoas em situação de vulnerabilidade',
      en: 'Temporary accommodation for people in vulnerable situations',
      fr: 'Hébergement temporaire pour les personnes en situation de vulnérabilité',
      zh: '为处于脆弱状况的人们提供临时住宿'
    }
  },
  {
    icon: 'local_police',
    title: {
      es: 'Comisarías',
      pt: 'Delegacias',
      en: 'Police Stations',
      fr: 'Commissariats',
      zh: '警察局'
    },
    description: {
      es: 'Comisarías de policía y centros de atención al migrante',
      pt: 'Delegacias de polícia e centros de atendimento ao migrante',
      en: 'Police stations and migrant assistance centers',
      fr: 'Commissariats de police et centres d\'assistance aux migrants',
      zh: '警察局和移民援助中心'
    }
  },
  {
    icon: 'account_balance',
    title: {
      es: 'Oficinas Públicas',
      pt: 'Escritórios Públicos',
      en: 'Public Offices',
      fr: 'Bureaux Publics',
      zh: '公共办公室'
    },
    description: {
      es: 'Ministerios y dependencias del gobierno para trámites',
      pt: 'Ministérios e dependências do governo para tramites',
      en: 'Ministries and government offices for procedures',
      fr: 'Ministères et bureaux gouvernementaux pour les démarches',
      zh: '办理手续的部门和政府办公室'
    }
  },
  {
    icon: 'local_library',
    title: {
      es: 'Bibliotecas',
      pt: 'Bibliotecas',
      en: 'Libraries',
      fr: 'Bibliothèques',
      zh: '图书馆'
    },
    description: {
      es: 'Espacios públicos con acceso a internet y recursos educativos',
      pt: 'Espaços públicos com acesso à internet e recursos educativos',
      en: 'Public spaces with internet access and educational resources',
      fr: 'Espaces publics avec accès à Internet et ressources éducatives',
      zh: '提供互联网接入和教育资源的公共空间'
    }
  }
];

export const proceduresItems = [
  {
    icon: 'assignment_ind',
    title: {
      es: 'Cédula de Identidad',
      pt: 'Cédula de Identidade',
      en: 'Identity Card',
      fr: 'Carte d\'Identité',
      zh: '身份证'
    },
    description: {
      es: 'Trámite para obtener tu cédula de identidad uruguaya',
      pt: 'Procedimento para obter sua cédula de identidade uruguaia',
      en: 'Procedure to obtain your Uruguayan identity card',
      fr: 'Démarche pour obtenir votre carte d\'identité uruguayenne',
      zh: '获取乌拉圭身份证的手续'
    }
  },
  {
    icon: 'badge',
    title: {
      es: 'Residencia',
      pt: 'Residência',
      en: 'Residency',
      fr: 'Résidence',
      zh: '居留权'
    },
    description: {
      es: 'Solicitud de residencia permanente o temporal en Uruguay',
      pt: 'Solicitação de residência permanente ou temporária no Uruguai',
      en: 'Application for permanent or temporary residency in Uruguay',
      fr: 'Demande de résidence permanente ou temporaire en Uruguay',
      zh: '申请乌拉圭的永久或临时居留权'
    }
  },
  {
    icon: 'local_police',
    title: {
      es: 'Registro Migratorio',
      pt: 'Registro Migratório',
      en: 'Migration Registry',
      fr: 'Registre Migratoire',
      zh: '移民登记'
    },
    description: {
      es: 'Registro de entrada y documentación migratoria requerida',
      pt: 'Registro de entrada e documentação migratória necessária',
      en: 'Entry registration and required migration documentation',
      fr: 'Enregistrement d\'entrée et documentation migratoire requise',
      zh: '入境登记和所需的移民文件'
    }
  },
  {
    icon: 'healing',
    title: {
      es: 'Carné de Salud',
      pt: 'Carteira de Saúde',
      en: 'Health Card',
      fr: 'Carnet de Santé',
      zh: '健康卡'
    },
    description: {
      es: 'Obtención del carné de salud para trabajo y estudios',
      pt: 'Obtenção da carteira de saúde para trabalho e estudos',
      en: 'Obtaining health card for work and studies',
      fr: 'Obtention du carnet de santé pour le travail et les études',
      zh: '为工作和学习获取健康卡'
    }
  },
  {
    icon: 'school',
    title: {
      es: 'Inscripción Educativa',
      pt: 'Inscrição Educacional',
      en: 'Educational Enrollment',
      fr: 'Inscription Scolaire',
      zh: '教育注册'
    },
    description: {
      es: 'Inscripción de niños y adultos en instituciones educativas',
      pt: 'Inscrição de crianças e adultos em instituições educacionais',
      en: 'Enrollment of children and adults in educational institutions',
      fr: 'Inscription d\'enfants et d\'adultes dans des établissements d\'enseignement',
      zh: '儿童和成人在教育机构的注册'
    }
  },
  {
    icon: 'attach_money',
    title: {
      es: 'Ayudas Sociales',
      pt: 'Ajudas Sociais',
      en: 'Social Assistance',
      fr: 'Aides Sociales',
      zh: '社会援助'
    },
    description: {
      es: 'Programas de apoyo económico y social para migrantes',
      pt: 'Programas de apoio econômico e social para migrantes',
      en: 'Economic and social support programs for migrants',
      fr: 'Programmes de soutien économique et social pour les migrants',
      zh: '为移民提供的经济和社会支持计划'
    }
  }
];

export const communityItems = [
  {
    icon: 'groups',
    title: {
      es: 'Comunidades',
      pt: 'Comunidades',
      en: 'Communities',
      fr: 'Communautés',
      zh: '社区'
    },
    description: {
      es: 'Conecta con comunidades de tu país de origen en Uruguay',
      pt: 'Conecte-se com comunidades do seu país de origen no Uruguai',
      en: 'Connect with communities from your country of origin in Uruguay',
      fr: 'Connectez-vous avec des communautés de votre pays d\'origine en Uruguay',
      zh: '在乌拉圭与您原籍国的社区联系'
    }
  },
  {
    icon: 'volunteer_activism',
    title: {
      es: 'Voluntariado',
      pt: 'Voluntariado',
      en: 'Volunteering',
      fr: 'Bénévolat',
      zh: '志愿服务'
    },
    description: {
      es: 'Oportunidades para participar como voluntario y ayudar a otros',
      pt: 'Oportunidades para participar como voluntário e ajudar outros',
      en: 'Opportunities to participate as a volunteer and help others',
      fr: 'Opportunités de participer en tant que bénévole et d\'aider les autres',
      zh: '作为志愿者参与并帮助他人的机会'
    }
  },
  {
    icon: 'celebration',
    title: {
      es: 'Eventos Culturales',
      pt: 'Eventos Culturais',
      en: 'Cultural Events',
      fr: 'Événements Culturels',
      zh: '文化活动'
    },
    description: {
      es: 'Actividades y eventos culturales para la comunidad migrante',
      pt: 'Atividades e eventos culturais para a comunidade migrante',
      en: 'Cultural activities and events for the migrant community',
      fr: 'Activités et événements culturels pour la communauté migrante',
      zh: '为移民社区举办的文化活动和事件'
    }
  },
  {
    icon: 'forum',
    title: {
      es: 'Foros de Ayuda',
      pt: 'Fóruns de Ajuda',
      en: 'Help Forums',
      fr: 'Forums d\'Aide',
      zh: '帮助论坛'
    },
    description: {
      es: 'Espacios de conversación y apoyo entre migrantes',
      pt: 'Espaços de conversação e apoio entre migrantes',
      en: 'Conversation and support spaces among migrants',
      fr: 'Espaces de conversation et de soutien entre migrants',
      zh: '移民之间的对话和支持空间'
    }
  },
  {
    icon: 'connect_without_contact',
    title: {
      es: 'Redes de Apoyo',
      pt: 'Redes de Apoio',
      en: 'Support Networks',
      fr: 'Réseaux de Soutien',
      zh: '支持网络'
    },
    description: {
      es: 'Organizaciones que brindan apoyo legal y social a migrantes',
      pt: 'Organizações que fornecem apoio legal e social a migrantes',
      en: 'Organizations providing legal and social support to migrants',
      fr: 'Organisations fournissant un soutien juridique et social aux migrants',
      zh: '为移民提供法律和社会支持的组织'
    }
  },
  {
    icon: 'history_edu',
    title: {
      es: 'Testimonios',
      pt: 'Depoimentos',
      en: 'Testimonials',
      fr: 'Témoignages',
      zh: '感言'
    },
    description: {
      es: 'Historias de éxito de migrantes que se integraron en Uruguay',
      pt: 'Histórias de sucesso de migrantes que se integraram no Uruguai',
      en: 'Success stories of migrants who integrated in Uruguay',
      fr: 'Histoires de réussite de migrants qui se sont intégrés en Uruguay',
      zh: '成功融入乌拉圭的移民故事'
    }
  }
];

export const languages = [
  { code: 'es', name: 'Español' },
  { code: 'pt', name: 'Português' },
  { code: 'en', name: 'English' },
  { code: 'fr', name: 'Français' },
  { code: 'zh', name: '中文' }
];