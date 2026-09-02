export type Locale = "pt" | "en" | "es";

export interface Translations {
  header: {
    navLinks: string[];
    talkToTeam: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    ctaPrimary: string;
    ctaSecondary: string;
    indicators: string[];
    imageAlt: string;
  };
  quemSomos: {
    eyebrow: string;
    title: string;
    description1: string;
    description2: string;
    pillars: string[];
    imageAlt: string;
    imageCaption: string;
  };
  areasProducao: {
    eyebrow: string;
    title: string;
    areas: { title: string; description: string }[];
  };
  cadeiasProdutivas: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cultures: { name: string; description: string }[];
  };
  producaoIntegrada: {
    eyebrow: string;
    title: string;
    steps: string[];
  };
  exportacao: {
    eyebrow: string;
    title: string;
    points: { title: string; description: string }[];
    mapAlt: string;
    mapLabel: string;
  };
  sustentabilidade: {
    eyebrow: string;
    title: string;
    pillars: { title: string; description: string }[];
  };
  sinergias: {
    eyebrow: string;
    title: string;
    items: { title: string; description: string }[];
  };
  ctaFinal: {
    eyebrow: string;
    title: string;
    cta: string;
    imageAlt: string;
  };
  footer: {
    tagline: string;
    contactEmail: string;
    contactPhone: string;
    contactAddress: string;
    columns: { title: string; links: string[] }[];
    rights: string;
  };
}

export const translations: Record<Locale, Translations> = {
  pt: {
    header: {
      navLinks: ["Início", "Produção", "Cadeias Produtivas", "Exportação", "Sustentabilidade", "Contacto"],
      talkToTeam: "Falar com a Equipa",
      openMenu: "Abrir menu",
      closeMenu: "Fechar menu",
    },
    hero: {
      eyebrow: "Moçambique · Agronegócio Global",
      title: "Agricultura Inteligente para Mercados Globais",
      description:
        "Produzimos alimentos de elevada qualidade através de cadeias produtivas integradas, impulsionando a segurança alimentar e a exportação de produtos agrícolas moçambicanos.",
      ctaPrimary: "Explorar Produção",
      ctaSecondary: "Falar com a Equipa",
      indicators: ["Produção Sustentável", "Exportação Internacional", "Cadeias Produtivas Integradas"],
      imageAlt: "Campos agrícolas ao nascer do sol",
    },
    quemSomos: {
      eyebrow: "Quem Somos",
      title:
        "Transformamos o agronegócio moçambicano através de inovação, eficiência e investimento.",
      description1:
        "A Supremo Agribusiness integra produção, processamento e logística num único sistema, elevando o padrão da agricultura nacional aos requisitos dos mercados mais exigentes do mundo. Investimos em tecnologia, gestão hídrica e capital humano para que cada hectare cultivado gere valor consistente — da terra ao porto.",
      description2:
        "A nossa visão é posicionar Moçambique como fornecedor de referência em produtos agrícolas de exportação, através de cadeias produtivas transparentes e rastreáveis.",
      pillars: ["Produção Agrícola", "Cadeias Produtivas", "Exportação"],
      imageAlt: "Equipa Supremo Agribusiness numa unidade de produção integrada",
      imageCaption: "Projeto Integrado de Produção Agrícola",
    },
    areasProducao: {
      eyebrow: "Áreas de Produção",
      title: "Três frentes de produção, um único padrão de excelência.",
      areas: [
        {
          title: "Horticultura",
          description:
            "Cultivo intensivo de hortícolas sob controlo climático e irrigação de precisão, garantindo qualidade e regularidade de fornecimento.",
        },
        {
          title: "Fruticultura",
          description:
            "Pomares de elevada produtividade, geridos com práticas agronómicas avançadas orientadas para os padrões de exportação.",
        },
        {
          title: "Projeto Integrado de Produção Agrícola",
          description:
            "Um modelo que une produção, processamento e armazenamento numa só cadeia de valor, da semente ao mercado internacional.",
        },
      ],
    },
    cadeiasProdutivas: {
      eyebrow: "Cadeias Produtivas",
      title: "Cinco culturas, uma rede de valor integrada.",
      subtitle:
        "Cada cadeia é gerida de forma independente e rastreável, da semente à exportação, assegurando qualidade constante em cada lote.",
      cultures: [
        {
          name: "Arroz",
          description:
            "Produção em várzeas irrigadas, com variedades de alto rendimento adaptadas ao clima moçambicano.",
        },
        {
          name: "Milho",
          description:
            "Cultura base da segurança alimentar nacional, com potencial de excedente para exportação.",
        },
        {
          name: "Feijão",
          description:
            "Leguminosa de rotação que fortalece o solo e diversifica a cadeia produtiva.",
        },
        {
          name: "Soja",
          description:
            "Oleaginosa de elevado valor comercial, processada localmente antes de seguir para exportação.",
        },
        {
          name: "Gergelim",
          description:
            "Cultura de exportação com procura crescente em mercados internacionais.",
        },
      ],
    },
    producaoIntegrada: {
      eyebrow: "Produção Integrada",
      title: "Um único fluxo, do campo ao porto.",
      steps: ["Produção", "Colheita", "Processamento", "Armazenamento", "Logística", "Exportação"],
    },
    exportacao: {
      eyebrow: "Exportação Internacional",
      title: "Da produção moçambicana para os mercados do mundo.",
      points: [
        {
          title: "Controlo de Qualidade",
          description: "Inspeção e monitorização em cada etapa, do campo à embalagem final.",
        },
        {
          title: "Certificações",
          description: "Conformidade com normas internacionais de segurança alimentar e origem.",
        },
        {
          title: "Logística Internacional",
          description:
            "Rotas otimizadas por via marítima, terrestre e aérea até aos principais portos globais.",
        },
        {
          title: "Cadeia de Abastecimento",
          description: "Rastreabilidade completa, do lote de origem ao contentor de exportação.",
        },
      ],
      mapAlt: "Ilustração estilizada de rotas de exportação a partir de Moçambique para mercados internacionais",
      mapLabel: "MOÇAMBIQUE",
    },
    sustentabilidade: {
      eyebrow: "Sustentabilidade",
      title: "Produzir Hoje Preservando o Amanhã",
      pillars: [
        {
          title: "Agricultura Sustentável",
          description:
            "Práticas de cultivo que preservam a fertilidade do solo e a biodiversidade a longo prazo.",
        },
        {
          title: "Gestão Eficiente da Água",
          description:
            "Sistemas de irrigação de precisão que reduzem o consumo hídrico sem comprometer a produtividade.",
        },
        {
          title: "Desenvolvimento das Comunidades",
          description:
            "Criação de emprego local e capacitação técnica das comunidades onde operamos.",
        },
        {
          title: "Inovação Tecnológica",
          description:
            "Monitorização de dados agrícolas para decisões mais precisas e produção mais eficiente.",
        },
      ],
    },
    sinergias: {
      eyebrow: "Sinergias Estratégicas",
      title: "Valor que se estende além do campo.",
      items: [
        {
          title: "Turismo",
          description:
            "Integração entre produção agrícola, turismo rural e valorização do território, criando experiências autênticas ligadas à terra que produz.",
        },
        {
          title: "Capital Advisory",
          description:
            "Estruturação de investimentos, desenvolvimento de projetos agrícolas e parcerias estratégicas para acelerar o crescimento do setor.",
        },
      ],
    },
    ctaFinal: {
      eyebrow: "Cultivando Valor. Exportando o Futuro.",
      title: "Cultivamos oportunidades que atravessam fronteiras.",
      cta: "Entrar em Contacto",
      imageAlt: "Plantação ao entardecer",
    },
    footer: {
      tagline: "Cultivando Valor. Exportando o Futuro.",
      contactEmail: "[email de contacto]",
      contactPhone: "[telefone de contacto]",
      contactAddress: "[morada]",
      columns: [
        {
          title: "Produção",
          links: ["Horticultura", "Fruticultura", "Projeto Integrado", "Cadeias Produtivas"],
        },
        {
          title: "Exportação",
          links: ["Controlo de Qualidade", "Certificações", "Logística Internacional"],
        },
        {
          title: "Sustentabilidade",
          links: ["Agricultura Sustentável", "Gestão da Água", "Comunidades"],
        },
      ],
      rights: "Todos os direitos reservados.",
    },
  },
  en: {
    header: {
      navLinks: ["Home", "Production", "Value Chains", "Export", "Sustainability", "Contact"],
      talkToTeam: "Talk to Our Team",
      openMenu: "Open menu",
      closeMenu: "Close menu",
    },
    hero: {
      eyebrow: "Mozambique · Global Agribusiness",
      title: "Smart Agriculture for Global Markets",
      description:
        "We produce high-quality food through integrated value chains, driving food security and the export of Mozambican agricultural products.",
      ctaPrimary: "Explore Production",
      ctaSecondary: "Talk to Our Team",
      indicators: ["Sustainable Production", "International Export", "Integrated Value Chains"],
      imageAlt: "Agricultural fields at sunrise",
    },
    quemSomos: {
      eyebrow: "Who We Are",
      title:
        "We are transforming Mozambican agribusiness through innovation, efficiency and investment.",
      description1:
        "Supremo Agribusiness integrates production, processing and logistics into a single system, raising the standard of national agriculture to meet the demands of the world's most exacting markets. We invest in technology, water management and human capital so every hectare cultivated generates consistent value — from the land to the port.",
      description2:
        "Our vision is to position Mozambique as a benchmark supplier of export agricultural products, through transparent and traceable value chains.",
      pillars: ["Agricultural Production", "Value Chains", "Export"],
      imageAlt: "Supremo Agribusiness team at an integrated production facility",
      imageCaption: "Integrated Agricultural Production Project",
    },
    areasProducao: {
      eyebrow: "Production Areas",
      title: "Three production fronts, a single standard of excellence.",
      areas: [
        {
          title: "Horticulture",
          description:
            "Intensive cultivation of vegetables under climate control and precision irrigation, ensuring quality and consistent supply.",
        },
        {
          title: "Fruit Growing",
          description:
            "High-productivity orchards, managed with advanced agronomic practices geared to export standards.",
        },
        {
          title: "Integrated Agricultural Production Project",
          description:
            "A model that unites production, processing and storage in a single value chain, from seed to international market.",
        },
      ],
    },
    cadeiasProdutivas: {
      eyebrow: "Value Chains",
      title: "Five crops, one integrated value network.",
      subtitle:
        "Each chain is managed independently and traceably, from seed to export, ensuring consistent quality in every batch.",
      cultures: [
        {
          name: "Rice",
          description:
            "Production in irrigated lowlands, with high-yield varieties adapted to the Mozambican climate.",
        },
        {
          name: "Maize",
          description: "A staple crop for national food security, with surplus potential for export.",
        },
        {
          name: "Beans",
          description: "A rotation legume that strengthens the soil and diversifies the value chain.",
        },
        {
          name: "Soybean",
          description: "A high commercial value oilseed, processed locally before export.",
        },
        {
          name: "Sesame",
          description: "An export crop with growing demand in international markets.",
        },
      ],
    },
    producaoIntegrada: {
      eyebrow: "Integrated Production",
      title: "One single flow, from field to port.",
      steps: ["Production", "Harvest", "Processing", "Storage", "Logistics", "Export"],
    },
    exportacao: {
      eyebrow: "International Export",
      title: "From Mozambican production to markets around the world.",
      points: [
        {
          title: "Quality Control",
          description: "Inspection and monitoring at every stage, from the field to final packaging.",
        },
        {
          title: "Certifications",
          description: "Compliance with international food safety and origin standards.",
        },
        {
          title: "International Logistics",
          description: "Optimized routes by sea, land and air to major global ports.",
        },
        {
          title: "Supply Chain",
          description: "Full traceability, from the batch of origin to the export container.",
        },
      ],
      mapAlt: "Stylized illustration of export routes from Mozambique to international markets",
      mapLabel: "MOZAMBIQUE",
    },
    sustentabilidade: {
      eyebrow: "Sustainability",
      title: "Producing Today While Preserving Tomorrow",
      pillars: [
        {
          title: "Sustainable Agriculture",
          description: "Cultivation practices that preserve soil fertility and biodiversity long term.",
        },
        {
          title: "Efficient Water Management",
          description:
            "Precision irrigation systems that reduce water use without compromising productivity.",
        },
        {
          title: "Community Development",
          description: "Creating local jobs and technical training for the communities where we operate.",
        },
        {
          title: "Technological Innovation",
          description:
            "Agricultural data monitoring for more precise decisions and more efficient production.",
        },
      ],
    },
    sinergias: {
      eyebrow: "Strategic Synergies",
      title: "Value that extends beyond the field.",
      items: [
        {
          title: "Tourism",
          description:
            "Integration between agricultural production, rural tourism and land value creation, crafting authentic experiences connected to the land that produces.",
        },
        {
          title: "Capital Advisory",
          description:
            "Structuring investments, developing agricultural projects and forging strategic partnerships to accelerate the sector's growth.",
        },
      ],
    },
    ctaFinal: {
      eyebrow: "Cultivating Value. Exporting the Future.",
      title: "We cultivate opportunities that cross borders.",
      cta: "Get in Touch",
      imageAlt: "Plantation at dusk",
    },
    footer: {
      tagline: "Cultivating Value. Exporting the Future.",
      contactEmail: "[contact email]",
      contactPhone: "[contact phone]",
      contactAddress: "[address]",
      columns: [
        {
          title: "Production",
          links: ["Horticulture", "Fruit Growing", "Integrated Project", "Value Chains"],
        },
        {
          title: "Export",
          links: ["Quality Control", "Certifications", "International Logistics"],
        },
        {
          title: "Sustainability",
          links: ["Sustainable Agriculture", "Water Management", "Communities"],
        },
      ],
      rights: "All rights reserved.",
    },
  },
  es: {
    header: {
      navLinks: ["Inicio", "Producción", "Cadenas de Valor", "Exportación", "Sostenibilidad", "Contacto"],
      talkToTeam: "Hablar con el Equipo",
      openMenu: "Abrir menú",
      closeMenu: "Cerrar menú",
    },
    hero: {
      eyebrow: "Mozambique · Agronegocio Global",
      title: "Agricultura Inteligente para Mercados Globales",
      description:
        "Producimos alimentos de alta calidad a través de cadenas de valor integradas, impulsando la seguridad alimentaria y la exportación de productos agrícolas mozambiqueños.",
      ctaPrimary: "Explorar Producción",
      ctaSecondary: "Hablar con el Equipo",
      indicators: ["Producción Sostenible", "Exportación Internacional", "Cadenas de Valor Integradas"],
      imageAlt: "Campos agrícolas al amanecer",
    },
    quemSomos: {
      eyebrow: "Quiénes Somos",
      title:
        "Transformamos el agronegocio mozambiqueño a través de la innovación, la eficiencia y la inversión.",
      description1:
        "Supremo Agribusiness integra producción, procesamiento y logística en un único sistema, elevando el estándar de la agricultura nacional a los requisitos de los mercados más exigentes del mundo. Invertimos en tecnología, gestión hídrica y capital humano para que cada hectárea cultivada genere valor constante, desde la tierra hasta el puerto.",
      description2:
        "Nuestra visión es posicionar a Mozambique como proveedor de referencia de productos agrícolas de exportación, mediante cadenas de valor transparentes y trazables.",
      pillars: ["Producción Agrícola", "Cadenas de Valor", "Exportación"],
      imageAlt: "Equipo de Supremo Agribusiness en una unidad de producción integrada",
      imageCaption: "Proyecto Integrado de Producción Agrícola",
    },
    areasProducao: {
      eyebrow: "Áreas de Producción",
      title: "Tres frentes de producción, un único estándar de excelencia.",
      areas: [
        {
          title: "Horticultura",
          description:
            "Cultivo intensivo de hortalizas bajo control climático y riego de precisión, garantizando calidad y regularidad en el suministro.",
        },
        {
          title: "Fruticultura",
          description:
            "Huertos de alta productividad, gestionados con prácticas agronómicas avanzadas orientadas a los estándares de exportación.",
        },
        {
          title: "Proyecto Integrado de Producción Agrícola",
          description:
            "Un modelo que une producción, procesamiento y almacenamiento en una sola cadena de valor, desde la semilla hasta el mercado internacional.",
        },
      ],
    },
    cadeiasProdutivas: {
      eyebrow: "Cadenas de Valor",
      title: "Cinco cultivos, una red de valor integrada.",
      subtitle:
        "Cada cadena se gestiona de forma independiente y trazable, desde la semilla hasta la exportación, garantizando una calidad constante en cada lote.",
      cultures: [
        {
          name: "Arroz",
          description:
            "Producción en tierras bajas irrigadas, con variedades de alto rendimiento adaptadas al clima mozambiqueño.",
        },
        {
          name: "Maíz",
          description:
            "Cultivo base de la seguridad alimentaria nacional, con potencial excedentario para exportación.",
        },
        {
          name: "Frijol",
          description: "Leguminosa de rotación que fortalece el suelo y diversifica la cadena productiva.",
        },
        {
          name: "Soja",
          description:
            "Oleaginosa de alto valor comercial, procesada localmente antes de su exportación.",
        },
        {
          name: "Sésamo",
          description: "Cultivo de exportación con demanda creciente en los mercados internacionales.",
        },
      ],
    },
    producaoIntegrada: {
      eyebrow: "Producción Integrada",
      title: "Un único flujo, del campo al puerto.",
      steps: ["Producción", "Cosecha", "Procesamiento", "Almacenamiento", "Logística", "Exportación"],
    },
    exportacao: {
      eyebrow: "Exportación Internacional",
      title: "De la producción mozambiqueña a los mercados del mundo.",
      points: [
        {
          title: "Control de Calidad",
          description: "Inspección y monitorización en cada etapa, desde el campo hasta el embalaje final.",
        },
        {
          title: "Certificaciones",
          description: "Cumplimiento de las normas internacionales de seguridad alimentaria y origen.",
        },
        {
          title: "Logística Internacional",
          description:
            "Rutas optimizadas por vía marítima, terrestre y aérea hacia los principales puertos globales.",
        },
        {
          title: "Cadena de Suministro",
          description: "Trazabilidad completa, desde el lote de origen hasta el contenedor de exportación.",
        },
      ],
      mapAlt: "Ilustración estilizada de rutas de exportación desde Mozambique hacia mercados internacionales",
      mapLabel: "MOZAMBIQUE",
    },
    sustentabilidade: {
      eyebrow: "Sostenibilidad",
      title: "Producir Hoy Preservando el Mañana",
      pillars: [
        {
          title: "Agricultura Sostenible",
          description:
            "Prácticas de cultivo que preservan la fertilidad del suelo y la biodiversidad a largo plazo.",
        },
        {
          title: "Gestión Eficiente del Agua",
          description:
            "Sistemas de riego de precisión que reducen el consumo hídrico sin comprometer la productividad.",
        },
        {
          title: "Desarrollo de las Comunidades",
          description:
            "Creación de empleo local y capacitación técnica de las comunidades donde operamos.",
        },
        {
          title: "Innovación Tecnológica",
          description:
            "Monitorización de datos agrícolas para decisiones más precisas y una producción más eficiente.",
        },
      ],
    },
    sinergias: {
      eyebrow: "Sinergias Estratégicas",
      title: "Valor que se extiende más allá del campo.",
      items: [
        {
          title: "Turismo",
          description:
            "Integración entre la producción agrícola, el turismo rural y la valorización del territorio, creando experiencias auténticas vinculadas a la tierra que produce.",
        },
        {
          title: "Capital Advisory",
          description:
            "Estructuración de inversiones, desarrollo de proyectos agrícolas y alianzas estratégicas para acelerar el crecimiento del sector.",
        },
      ],
    },
    ctaFinal: {
      eyebrow: "Cultivando Valor. Exportando el Futuro.",
      title: "Cultivamos oportunidades que atraviesan fronteras.",
      cta: "Ponerse en Contacto",
      imageAlt: "Plantación al atardecer",
    },
    footer: {
      tagline: "Cultivando Valor. Exportando el Futuro.",
      contactEmail: "[correo de contacto]",
      contactPhone: "[teléfono de contacto]",
      contactAddress: "[dirección]",
      columns: [
        {
          title: "Producción",
          links: ["Horticultura", "Fruticultura", "Proyecto Integrado", "Cadenas de Valor"],
        },
        {
          title: "Exportación",
          links: ["Control de Calidad", "Certificaciones", "Logística Internacional"],
        },
        {
          title: "Sostenibilidad",
          links: ["Agricultura Sostenible", "Gestión del Agua", "Comunidades"],
        },
      ],
      rights: "Todos los derechos reservados.",
    },
  },
};
