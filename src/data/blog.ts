export interface BlogPost {
  slug: string;
  title: string;
  subtitle: string;
  date: string;
  readTime: string;
  category: string;
  coverImage: string;
  summary: string;
  content: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "implantes-dentarios-qualidade-de-vida-sem-medo",
    title: "Implantes Dentários: Como recuperar a segurança para sorrir e comer sem preocupações",
    subtitle: "Entenda como a implantodontia moderna devolve firmeza mastigatória, conforto e autoestima de forma segura.",
    date: "01 de Dezembro, 2026",
    readTime: "4 min de leitura",
    category: "Reabilitação Oral",
    coverImage: "/tratamentos/trat_implante.webp",
    summary: "Saiba como funciona o planejamento de implantes dentários e por que ele evita a perda óssea e devolve a função natural dos dentes.",
    content: [
      "A perda de um ou mais dentes impacta muito além da aparência: dificulta a mastigação correta dos alimentos, sobrecarrega os dentes vizinhos e provoca a reabsorção gradual do osso da mandíbula ou maxilar.",
      "Na clínica da Dra. Roberta Almeida, no Capão Raso em Curitiba, o planejamento de implantes é conduzido com calma, exames precisos e explicação transparente de cada etapa — desde a avaliação inicial até a instalação da prótese definitiva.",
      "Utilizando pinos de titânio biocompatíveis que se integram naturalmente ao osso, os implantes permitem que você volte a saborear qualquer alimento sem receio de deslocamentos ou desconfortos comuns às dentaduras móveis antigas.",
      "Seja para repor um único dente, criar uma ponte fixa sobre implantes ou realizar uma reabilitação total, nosso compromisso é unir técnica segura com acolhimento humano do início ao fim.",
    ],
  },
  {
    slug: "invisalign-vs-aparelho-ortodontico-como-escolher",
    title: "Invisalign ou Aparelho Fixo: Qual a melhor opção para alinhar o seu sorriso?",
    subtitle: "Compare estética, conforto na fala, facilidade de higienização e previsibilidade entre os tratamentos ortodônticos.",
    date: "28 de Novembro, 2026",
    readTime: "3 min de leitura",
    category: "Ortodontia",
    coverImage: "/tratamentos/trat_invisalign.webp",
    summary: "Descubra as vantagens dos alinhadores transparentes Invisalign em comparação ao aparelho ortodôntico convencional.",
    content: [
      "Alinhar os dentes é fundamental não apenas pela beleza do sorriso, mas também para evitar desgastes desiguais, dores na mandíbula e acúmulo de placa em dentes encavalados.",
      "O Aparelho Ortodôntico tradicional segue sendo uma ferramenta extremamente eficaz e versátil para corrigir desde casos leves até mordidas complexas, com acompanhamento mensal próximo e seguro.",
      "Já o sistema Invisalign utiliza placas transparentes sob medida que movimentam os dentes gradualmente com discrição absoluta. Você pode removê-las para comer suas refeições favoritas e passar fio dental sem obstáculos metálicos.",
      "Durante a consulta de avaliação conosco, analisamos sua mordida, sua rotina diária e suas expectativas para indicar a alternativa mais rápida e confortável para o seu caso.",
    ],
  },
  {
    slug: "extracao-de-siso-tranquila-e-recuperacao-rapida",
    title: "Extração de Dente do Siso sem trauma: O que saber antes e depois do procedimento",
    subtitle: "Esclareça dúvidas sobre a remoção dos terceiros molares e descubra como ter uma recuperação serena e confortável.",
    date: "22 de Novembro, 2026",
    readTime: "3 min de leitura",
    category: "Cirurgia Oral",
    coverImage: "/tratamentos/trat_carie.webp",
    summary: "Dicas práticas para quem precisa remover os sisos e tem receio da cirurgia ou do pós-operatório.",
    content: [
      "Muitas pessoas adiam a remoção dos dentes do siso por medo da cirurgia. Porém, quando os terceiros molares não têm espaço suficiente na arcada, eles podem inflamar a gengiva (pericoronarite), causar dor reflexa no ouvido e empurrar os dentes vizinhos.",
      "Em nosso consultório no Capão Raso, priorizamos a calma e a explicação clara antes de cada movimento. A anestesia local de alta eficácia bloqueia qualquer sensação de dor durante o procedimento.",
      "Para um pós-operatório tranquilo nas primeiras 48 horas, recomendamos repouso relativo, alimentação fria e pastosa, compressas geladas externas e seguir exatamente a medicação prescrita.",
      "Se você sente incômodo no fundo da boca ou percebeu seu siso apontando torto, agende uma avaliação para planejarmos tudo com tranquilidade e segurança.",
    ],
  },
  {
    slug: "limpeza-dental-e-prevencao-para-quem-tem-medo",
    title: "Limpeza Dental Semestral e Cuidados Humanizados: A prevenção sem medo de dentista",
    subtitle: "Como consultas preventivas acolhedoras evitam cáries profundas, tártaro e necessidade de tratamento de canal.",
    date: "15 de Novembro, 2026",
    readTime: "3 min de leitura",
    category: "Prevenção",
    coverImage: "/tratamentos/trat_limpeza.webp",
    summary: "Por que manter a profilaxia a cada 6 meses é o caminho mais econômico, indolor e seguro para manter seus dentes naturais.",
    content: [
      "É muito comum recebermos pacientes que carregavam traumas antigos de consultório. Por isso, desde 2012 construímos um ambiente onde a escuta, o respeito ao ritmo do paciente e a delicadeza estão sempre em primeiro lugar.",
      "A limpeza dental (profilaxia) realizada a cada 6 meses remove a placa bacteriana mineralizada (tártaro) em áreas onde a escova e o fio dental não alcançam, prevenindo sangramento gengival e mau hálito.",
      "Além disso, o check-up periódico permite identificar micro-cáries ou pequenas trincas em restaurações antes que evoluam para dores agudas ou exijam um tratamento de canal.",
      "Cuidar preventivamente do sorriso custa menos tempo, evita desconfortos e garante tranquilidade para você e toda a sua família.",
    ],
  },
];
