import { Product, Category } from './types';

export const HERO_IMAGE = "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1400&q=80";

export const CATEGORIES: Category[] = [
  {
    id: 'pecas-auto',
    name: 'Peças Automotivas & Motores',
    description: 'Filtros, correias, travões, amortecedores e peças de substituição para veículos',
    image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 'ferramentas',
    name: 'Ferramentas & Equipamentos',
    description: 'Ferramentas elétricas, manuais, compressores, soldadura e equipamentos de oficina',
    image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 'componentes-eletricos',
    name: 'Componentes Elétricos',
    description: 'Disjuntores, cabos armados, motores elétricos, relés, fusíveis e automação',
    image: "https://images.unsplash.com/photo-1555680202-c86f0e12f086?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 'hidraulica-tubagens',
    name: 'Hidráulica & Canalização',
    description: 'Bombas de água, válvulas de pressão, conexões, tubagens e vedações industriais',
    image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 'parafusaria-fixacao',
    name: 'Parafusaria & Fixação',
    description: 'Parafusos de aço inox, porcas, anilhas, buchas de expansão, cavilhas e rebites',
    image: "https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 'pecas-eletrodomesticos',
    name: 'Peças de Eletrodomesticós',
    description: 'Compressores de frio, motores de máquina de lavar, termóstatos e placas eletrónicas',
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80"
  }
];

export const PRODUCTS: Product[] = [
  // --- PEÇAS AUTOMOTIVAS ---
  {
    id: 'filtro-oleo-fleetguard',
    name: 'Filtro de Óleo Heavy Duty LF16015',
    brand: 'Fleetguard',
    price: '18.500 AOA',
    tag: 'MAIS VENDIDO',
    category: 'Peças Automotivas & Motores',
    description: 'Filtro de óleo de alta eficiência para motores diesel e gasolina de carga pesada. Garante filtragem de micropartículas, aumentando a vida útil do motor sob altas temperaturas em Luanda.',
    image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=800&q=80",
    hoverImage: "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=800&q=80"
    ]
  },
  {
    id: 'kit-travoes-bosch',
    name: 'Kit de Pastilhas de Travão Cerâmicas',
    brand: 'Bosch Automotive',
    price: '42.000 AOA',
    originalPrice: '48.500 AOA',
    tag: 'PROMOÇÃO',
    category: 'Peças Automotivas & Motores',
    description: 'Jogo completo de calços e pastilhas de travão dianteiros de alta fricção e baixo desgaste. Silenciosos e altamente resistentes ao aquecimento constante no trânsito urbano.',
    image: "https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=800&q=80",
    hoverImage: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=800&q=80"
    ]
  },
  {
    id: 'correia-distribuicao-gates',
    name: 'Correia de Distribuição Dentada PowerGrip',
    brand: 'Gates Industrial',
    price: '28.000 AOA',
    tag: 'NOVO',
    category: 'Peças Automotivas & Motores',
    description: 'Correia de sincronização fabricada em borracha HNBR reforçada com fibra de vidro para tração contínua e perfeita precisão dos pistões e válvulas do motor.',
    image: "https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&w=800&q=80",
    hoverImage: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=800&q=80"
    ]
  },
  {
    id: 'bateria-varta-100ah',
    name: 'Bateria de Arranque Industrial 12V 100Ah',
    brand: 'VARTA Promotive',
    price: '125.000 AOA',
    tag: 'MAIS VENDIDO',
    category: 'Peças Automotivas & Motores',
    description: 'Bateria selada livre de manutenção com tecnologia Silver Calcium. Maior potência de arranque a frio (CCA 800A) ideal para geradores, jipes e camiões comerciais.',
    image: "https://images.unsplash.com/photo-1558441719-6779b6d81232?auto=format&fit=crop&w=800&q=80",
    hoverImage: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1558441719-6779b6d81232?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=800&q=80"
    ]
  },

  // --- FERRAMENTAS & EQUIPAMENTOS ---
  {
    id: 'rebarbadora-bosch-gws',
    name: 'Rebarbadora Angular 125mm 900W GWS 9-125',
    brand: 'Bosch Professional',
    price: '65.000 AOA',
    tag: 'MAIS VENDIDO',
    category: 'Ferramentas & Equipamentos',
    description: 'Rebarbadora profissional de alta potência com proteção contra rearranque e motor refrigerado a ar para corte e desbaste intenso de aços e cerâmicas em obra.',
    image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=800&q=80",
    hoverImage: "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=800&q=80"
    ]
  },
  {
    id: 'berbequim-dewalt-18v',
    name: 'Berbequim de Percussão sem Fios 18V XR',
    brand: 'DeWalt Industrial',
    price: '145.000 AOA',
    originalPrice: '165.000 AOA',
    tag: 'PROMOÇÃO',
    category: 'Ferramentas & Equipamentos',
    description: 'Berbequim aparafusador com motor Brushless sem escovas, inclui 2 baterias de lítio de 5.0Ah, carregador rápido e mala de transporte rígida TSTAK.',
    image: "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?auto=format&fit=crop&w=800&q=80",
    hoverImage: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=800&q=80"
    ]
  },
  {
    id: 'maquina-soldar-lincoln',
    name: 'Máquina de Soldar Inverter MIG/MMA 200A',
    brand: 'Lincoln Electric',
    price: '210.000 AOA',
    tag: 'NOVO',
    category: 'Ferramentas & Equipamentos',
    description: 'Aparelho portátil de soldadura Inverter monofásico com arco estável para elétrodo revestido e fio continuo. Acompanha tocha MIG, alicate de massa e máscara automática.',
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80",
    hoverImage: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80"
    ]
  },
  {
    id: 'compressor-ar-50l',
    name: 'Compressor de Ar com Depósito de 50L 2.5HP',
    brand: 'Fiac Air Compressor',
    price: '185.000 AOA',
    category: 'Ferramentas & Equipamentos',
    description: 'Compressor lubrificado a óleo com manómetro duplo e régua de pressão regulável. Ideal para pistolas de pintura, chaves de impacto e sopro técnico em oficinas.',
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80",
    hoverImage: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=800&q=80"
    ]
  },

  // --- COMPONENTES ELÉTRICOS ---
  {
    id: 'disjuntor-schneider-63a',
    name: 'Disjuntor Tripolar Industrial 63A C63',
    brand: 'Schneider Electric',
    price: '24.500 AOA',
    tag: 'MAIS VENDIDO',
    category: 'Componentes Elétricos',
    description: 'Disjuntor magnetotérmico com curva C para proteção de circuitos trifásicos contra sobrecargas e curto-circuitos em quadros elétricos residenciais e industriais.',
    image: "https://images.unsplash.com/photo-1555680202-c86f0e12f086?auto=format&fit=crop&w=800&q=80",
    hoverImage: "https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1555680202-c86f0e12f086?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?auto=format&fit=crop&w=800&q=80"
    ]
  },
  {
    id: 'motor-eletrico-weg-3hp',
    name: 'Motor Elétrico Trifásico 3HP / 2.2kW 1400RPM',
    brand: 'WEG Electric',
    price: '198.000 AOA',
    tag: 'NOVO',
    category: 'Componentes Elétricos',
    description: 'Motor de indução carcaça de ferro fundido IP55 blindado. Projetado para bombas, serras, guinchos e máquinas industriais com torque contínuo e elevada eficiência energetica W22.',
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80",
    hoverImage: "https://images.unsplash.com/photo-1555680202-c86f0e12f086?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1555680202-c86f0e12f086?auto=format&fit=crop&w=800&q=80"
    ]
  },
  {
    id: 'cabo-armado-condel',
    name: 'Cabo Elétrico Armado XLPE 4x10mm² (Rolo 50m)',
    brand: 'Condel Cabos',
    price: '175.000 AOA',
    originalPrice: '195.000 AOA',
    tag: 'PROMOÇÃO',
    category: 'Componentes Elétricos',
    description: 'Cabo de cobre rígido multifilar isolado com cobertura de fita de aço contra danos mecânicos. Indicado para ligações enterradas e quadros principais.',
    image: "https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?auto=format&fit=crop&w=800&q=80",
    hoverImage: "https://images.unsplash.com/photo-1555680202-c86f0e12f086?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1555680202-c86f0e12f086?auto=format&fit=crop&w=800&q=80"
    ]
  },

  // --- HIDRÁULICA & CANALIZAÇÃO ---
  {
    id: 'bomba-agua-pedrollo-1hp',
    name: 'Bomba de Água Periférica 1HP Autoaspirante',
    brand: 'Pedrollo Pumps',
    price: '85.000 AOA',
    tag: 'MAIS VENDIDO',
    category: 'Hidráulica & Canalização',
    description: 'Elevação de água potável e pressurização de edifícios com motor elétrico silencioso e impulsor em latão antiferrugem. Caudal de até 50 litros por minuto.',
    image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=800&q=80",
    hoverImage: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80"
    ]
  },
  {
    id: 'valvula-esfera-genebre',
    name: 'Válvula de Esfera de Latão 2" PN25',
    brand: 'Genebre Valves',
    price: '16.500 AOA',
    category: 'Hidráulica & Canalização',
    description: 'Válvula de passagem total com alavanca em aço inoxidável para corte rápido e seguro de redes de água, fluidos não corrosivos e sistemas de ar comprimido.',
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80",
    hoverImage: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=800&q=80"
    ]
  },

  // --- PARAFUSARIA & FIXAÇÃO ---
  {
    id: 'kit-parafusos-inox-m8',
    name: 'Maleta de Parafusos & Porcas Inox (300 Peças)',
    brand: 'FixPro Hardware',
    price: '32.000 AOA',
    tag: 'NOVO',
    category: 'Parafusaria & Fixação',
    description: 'Sortimento completo de parafusos sextavados M6, M8 e M10 em aço inoxidável A2 com porcas autotravantes e anilhas de pressão imunes à oxidação salina.',
    image: "https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?auto=format&fit=crop&w=800&q=80",
    hoverImage: "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=800&q=80"
    ]
  },

  // --- PEÇAS DE ELETRODOMÉSTICOS ---
  {
    id: 'compressor-embraco-r134a',
    name: 'Compressor de Refrigeração R134a 1/4 HP',
    brand: 'Embraco Cooling Solutions',
    price: '78.000 AOA',
    tag: 'MAIS VENDIDO',
    category: 'Peças de Eletrodomésticos',
    description: 'Motor compressor hermético para frigoríficos, arcas congeladoras e dispensadores de água. Baixo consumo elétrico, funcionamento silencioso e relé de arranque rápido.',
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80",
    hoverImage: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80"
    ]
  }
];

export const INSTAGRAM_FEED = [
  "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1555680202-c86f0e12f086?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?auto=format&fit=crop&w=600&q=80"
];

