export interface Treatment {
  slug: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  image: string;
  benefits: string[];
  indications: string[];
  faq: { q: string; a: string }[];
}

export const TREATMENTS: Treatment[] = [
  {
    slug: "implantes-dentarios",
    title: "Implantes Dentários",
    shortTitle: "Implantes Dentários",
    subtitle: "Recupere a segurança de mastigar e o prazer de sorrir com dentes fixos definitivos.",
    description:
      "Os implantes dentários substituem raízes perdidas com pinos de titânio biocompatíveis, devolvendo estabilidade total, conforto mastigatório e estética natural sem desconforto.",
    image: "/tratamentos/trat_implante.webp",
    benefits: [
      "Dentes fixos com força mastigatória semelhante aos naturais",
      "Preserva a estrutura óssea da face e o alinhamento dos dentes vizinhos",
      "Planejamento personalizado com máximo conforto e recuperação rápida",
    ],
    indications: [
      "Ausência de um ou vários dentes",
      "Pacientes que desejam abandonar próteses móveis soltas",
      "Reabilitação oral funcional e estética completa",
    ],
    faq: [
      {
        q: "O implante dentário causa dor?",
        a: "O procedimento é realizado com anestesia local eficaz e técnica delicada, proporcionando um pós-operatório muito tranquilo.",
      },
    ],
  },
  {
    slug: "invisalign",
    title: "Invisalign (Alinhadores Invisíveis)",
    shortTitle: "Invisalign",
    subtitle: "Alinhe seu sorriso de forma discreta, removível e com previsibilidade digital.",
    description:
      "Os alinhadores transparentes Invisalign corrigem o posicionamento dentário sem fios nem braquetes metálicos, permitindo que você remova o aparelho para se alimentar e higienizar os dentes.",
    image: "/tratamentos/trat_invisalign.webp",
    benefits: [
      "Praticamente invisível nas fotos, reuniões e no dia a dia",
      "Total conforto, sem atrito ou machucados na bochecha",
      "Fácil higienização com escova e fio dental",
    ],
    indications: [
      "Adultos e jovens que buscam ortodontia estética e discreta",
      "Dentes apinhados, girados ou com espaçamentos",
    ],
    faq: [
      {
        q: "Quantas horas por dia preciso usar os alinhadores?",
        a: "Recomenda-se o uso de 20 a 22 horas diárias, removendo apenas para comer e escovar os dentes.",
      },
    ],
  },
  {
    slug: "aparelho-ortodontico",
    title: "Aparelho Ortodôntico",
    shortTitle: "Aparelho Ortodôntico",
    subtitle: "Correção precisa da mordida e alinhamento dos dentes para crianças, jovens e adultos.",
    description:
      "Tratamento ortodôntico fixo (metálico ou estético) conduzido com acompanhamento próximo e explicações claras em cada manutenção mensal.",
    image: "/tratamentos/trat_ortodontia.webp",
    benefits: [
      "Correção eficaz de mordidas cruzadas, abertas e profundas",
      "Melhora da estética facial e do equilíbrio muscular",
      "Opções metálicas e estéticas adaptadas à sua preferência",
    ],
    indications: [
      "Dentes tortos ou falta de espaço na arcada",
      "Desvios de mordida ou estalos na articulação",
    ],
    faq: [
      {
        q: "Qual a frequência das manutenções?",
        a: "Em média a cada 30 dias, conforme o planejamento individualizado.",
      },
    ],
  },
  {
    slug: "protese-total-dentadura",
    title: "Prótese Total (Dentadura)",
    shortTitle: "Prótese Total",
    subtitle: "Próteses confortáveis com anatomia natural e encaixe preciso.",
    description:
      "Desenvolvemos próteses totais personalizadas respeitando a harmonia do seu rosto, a cor ideal dos dentes e o equilíbrio da mordida para que você volte a conversar e sorrir com tranquilidade.",
    image: "/tratamentos/trat_protese_total.webp",
    benefits: [
      "Melhora imediata da mastigação e da dicção",
      "Dentes com aparência e translucidez altamente naturais",
      "Ajustes cuidadosos para evitar machucados na gengiva",
    ],
    indications: [
      "Substituição integral dos dentes superiores ou inferiores",
      "Troca de dentaduras antigas desgastadas ou frouxas",
    ],
    faq: [
      {
        q: "Quando devo trocar uma prótese antiga?",
        a: "Recomenda-se avaliar a troca ou reembasamento a cada 5 anos devido às alterações naturais da gengiva.",
      },
    ],
  },
  {
    slug: "ponte-fixa-proteses",
    title: "Ponte Fixa, Dentaduras e Pontes",
    shortTitle: "Pontes & Próteses",
    subtitle: "Reabilitação com próteses dentárias fixas e removíveis sob medida.",
    description:
      "Oferecemos todas as modalidades de próteses dentárias — ponte fixa em porcelana ou zircônia, coroas unitárias, pontes móveis flexíveis e protocolos sobre implantes — devolvendo função e estética.",
    image: "/tratamentos/trat_protocolo.webp",
    benefits: [
      "Restaura o sorriso contínuo fechando espaços vazios",
      "Evita a movimentação dos dentes adjacentes",
      "Materiais resistentes e de alta durabilidade",
    ],
    indications: [
      "Substituição de um ou mais dentes entre dentes saudáveis",
      "Reabilitação protética sobre implantes ou raízes tratadas",
    ],
    faq: [
      {
        q: "Qual a diferença entre ponte fixa e prótese removível?",
        a: "A ponte fixa permanece cimentada ou parafusada de forma permanente, enquanto a removível pode ser retirada para limpeza.",
      },
    ],
  },
  {
    slug: "clareamento-dental",
    title: "Clareamento Dental",
    shortTitle: "Clareamento Dental",
    subtitle: "Sorriso mais branco, iluminado e jovem com proteção ao esmalte.",
    description:
      "Clareamento seguro supervisionado pela Dra. Roberta Almeida, combinando técnicas em consultório e moldeiras personalizadas com agentes dessensibilizantes.",
    image: "/tratamentos/trat_clareamento.webp",
    benefits: [
      "Remoção de manchas causadas por café, chá e pigmentos",
      "Controle rigoroso contra sensibilidade dentária",
      "Resultado uniforme e natural sem desgastar os dentes",
    ],
    indications: [
      "Dentes amarelados ou escurecidos",
      "Realce estético após ortodontia ou restaurações",
    ],
    faq: [
      {
        q: "Quanto tempo dura o resultado do clareamento?",
        a: "Em média de 1 a 3 anos, variando conforme hábitos alimentares e higiene.",
      },
    ],
  },
  {
    slug: "tratamento-de-canal",
    title: "Tratamento de Canal",
    shortTitle: "Tratamento de Canal",
    subtitle: "Elimine a dor e salve o seu dente natural com técnica cuidadosa e indolor.",
    description:
      "A endodontia moderna remove infecções e inflamações internas do dente com máxima precisão e anestesia eficaz, aliviando o incômodo e evitando extrações.",
    image: "/tratamentos/trat_canal.webp",
    benefits: [
      "Alívio rápido de dores agudas e sensibilidade extrema",
      "Preservação da raiz natural na arcada",
      "Atendimento calmo voltado também para quem tem medo de dentista",
    ],
    indications: [
      "Cáries profundas ou dor pulsátil",
      "Traumas dentários com comprometimento pulpar",
    ],
    faq: [
      {
        q: "É verdade que o tratamento de canal hoje não dói?",
        a: "Sim. Com técnicas anestésicas modernas, o paciente não sente dor durante o procedimento.",
      },
    ],
  },
  {
    slug: "extracao-de-siso",
    title: "Extração de Dente do Siso",
    shortTitle: "Extração de Siso",
    subtitle: "Cirurgia planejada com calma e segurança para sua tranquilidade.",
    description:
      "Realizamos extrações de sisos inclusos, semi-inclusos ou erupcionados com avaliação radiográfica prévia, atendimento acolhedor e orientações completas de pós-operatório.",
    image: "/tratamentos/trat_carie.webp",
    benefits: [
      "Previne dor, inflamação na gengiva e desalinhamento dental",
      "Atendimento sereno que transmite segurança do início ao fim",
      "Pós-operatório acompanhado com clareza pela nossa equipe",
    ],
    indications: [
      "Sisos nascendo sem espaço ou empurrando os demais dentes",
      "Dor, inchaço ou dificuldade de higienização no fundo da boca",
    ],
    faq: [
      {
        q: "Posso extrair mais de um siso no mesmo dia?",
        a: "Sim, após avaliação clínica e radiográfica definimos o protocolo mais confortável para você.",
      },
    ],
  },
  {
    slug: "cirurgias-odontologicas",
    title: "Cirurgias Odontológicas",
    shortTitle: "Cirurgias",
    subtitle: "Procedimentos cirúrgicos orais menores realizados com biossegurança e cuidado.",
    description:
      "Além das extrações de siso, executamos cirurgias pré-protéticas, enxertos, frenectomias e remoções de raízes residuais em ambiente tranquilo e esterilizado.",
    image: "/tratamentos/trat_implante.webp",
    benefits: [
      "Ambiente clínico preparado e rigorosa esterilização",
      "Técnicas minimamente traumáticas para cicatrização rápida",
      "Suporte atencioso antes e após o procedimento",
    ],
    indications: [
      "Regularização óssea e preparação para próteses/implantes",
      "Cirurgias gengivais e extrações complexas",
    ],
    faq: [
      {
        q: "Preciso de exames antes de uma cirurgia?",
        a: "Sim, avaliamos radiografias panorâmicas ou tomografias para planejar cada detalhe com segurança.",
      },
    ],
  },
  {
    slug: "restauracao-dentaria",
    title: "Restauração Dentária",
    shortTitle: "Restaurações",
    subtitle: "Recupere dentes cariados ou fraturados com resinas na cor natural do seu dente.",
    description:
      "Substituímos restaurações antigas escuras ou tratamos cáries reconstruindo a anatomia exata do dente com resinas compostas de alta estética e resistência.",
    image: "/tratamentos/trat_lentes.webp",
    benefits: [
      "Acabamento imperceptível na tonalidade exata do dente",
      "Elimina infiltrações e protege contra dor futura",
      "Substituição segura de amálgamas antigos por resina estética",
    ],
    indications: [
      "Dentes com cáries, lascas ou desgaste",
      "Troca de restaurações escuras ou infiltradas",
    ],
    faq: [
      {
        q: "Quanto tempo leva uma restauração?",
        a: "Na grande maioria dos casos é concluída em uma única consulta.",
      },
    ],
  },
  {
    slug: "limpeza-dental-profilaxia",
    title: "Limpeza Dental (Profilaxia)",
    shortTitle: "Limpeza & Profilaxia",
    subtitle: "Prevenção ativa contra tártaro, sangramento gengival e mau hálito.",
    description:
      "A profilaxia semestral remove a placa bacteriana calcificada (tártaro) e manchas superficiais com ultrassom e polimento suave, preservando a saúde das gengivas e dos dentes.",
    image: "/tratamentos/trat_limpeza.webp",
    benefits: [
      "Gengivas saudáveis, firmes e sem sangramentos",
      "Sensação imediata de frescor e hálito limpo",
      "Diagnóstico precoce que evita procedimentos complexos no futuro",
    ],
    indications: [
      "Manutenção preventiva recomendada a cada 6 meses",
      "Pacientes com implantes, aparelhos ou próteses",
    ],
    faq: [
      {
        q: "A limpeza estraga o esmalte do dente?",
        a: "Não. O ultrassom vibra removendo apenas o tártaro aderido, sem riscar ou enfraquecer o esmalte.",
      },
    ],
  },
  {
    slug: "odontologia-integrada",
    title: "Odontologia Integrada & Clínica Geral",
    shortTitle: "Clínica Geral",
    subtitle: "Acompanhamento completo para toda a família no Capão Raso desde 2012.",
    description:
      "Um olhar integrado sobre toda a sua saúde bucal: prevenção, diagnóstico, controle de bruxismo e plano de tratamento unificado para crianças, adultos e idosos.",
    image: "/tratamentos/trat_bruxismo.webp",
    benefits: [
      "Atendimento personalizado para toda a família em um só lugar",
      "Explicações transparentes de cada etapa do tratamento",
      "Horário estendido até às 20h para facilitar sua rotina",
    ],
    indications: [
      "Check-up odontológico completo e plano preventivo",
      "Cuidado contínuo para pais, filhos e avós",
    ],
    faq: [
      {
        q: "Vocês atendem crianças e idosos?",
        a: "Sim! Temos famílias inteiras acompanhadas conosco há mais de uma década em Curitiba.",
      },
    ],
  },
];
