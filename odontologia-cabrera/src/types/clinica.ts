/**
 * Tipos do conteúdo da landing page.
 * Títulos aceitam *asteriscos* para marcar a palavra de ênfase em itálico
 * (ex.: "Odontologia *humanizada*").
 */

export type IconName =
  | 'ortodontia' | 'protese' | 'endodontia' | 'clinica' | 'estetica'
  | 'shield' | 'heart' | 'chat' | 'pin' | 'clock' | 'instagram' | 'whatsapp'
  | 'calendar' | 'smile' | 'sparkle' | 'arrow';

/** Imagem: se `src` estiver vazio, renderiza um placeholder identificado. */
export interface Imagem {
  src?: string;
  alt: string;
  /** Proporção largura/altura, ex.: "4/5" */
  ratio: string;
  /** Descrição da foto que deve entrar aqui (aparece no placeholder). */
  placeholder: string;
}

export interface Cores {
  rosa: string;
  rosaEscuro: string;
  rosaPastel: string;
  creme: string;
  vinho: string;
  vinhoEscuro: string;
}

export interface Marca {
  nome: string;
  /** Parte do nome exibida em itálico no logo em texto */
  nomeDestaque: string;
  posicionamento: string;
  fontes: { titulo: string; corpo: string; googleFontsUrl: string };
}

export interface Profissional {
  nome: string;
  registro: string;
  bio: string;
  foto: Imagem;
}

export interface Especialidade {
  id: string;
  icone: IconName;
  nome: string;
  descricao: string;
  cta: string;
  mensagemWhatsApp: string;
  /** Opcional (4:3). Sem imagem, o card mostra só o ícone. */
  imagem?: Imagem;
}

export interface Depoimento {
  texto: string;
  autor: string;
  detalhe: string;
}

export interface Passo {
  titulo: string;
  descricao: string;
}

export interface Horario {
  dias: string;
  horas: string;
}

export interface Agendamento {
  whatsapp: {
    /** Somente dígitos, com DDI: 5515996409828 */
    numero: string;
    numeroExibicao: string;
  };
  /** Segundo canal (plataforma externa). Com `ativo: false` nada é renderizado. */
  plataformaExterna: {
    ativo: boolean;
    nome: string;
    url: string;
    rotulo: string;
  };
}

export interface Endereco {
  logradouro: string;
  bairro: string;
  cidade: string;
  uf: string;
  cep: string;
  complemento: string;
  referencia: string;
  geo: { lat: number; lng: number };
  /** Consulta usada no embed do Google Maps */
  mapsQuery: string;
  horarios: Horario[];
}

export interface Seo {
  title: string;
  description: string;
  url: string;
  ogImage: string;
  locale: string;
  themeColor: string;
  /** false = noindex (use em demos antes da venda) */
  indexar: boolean;
}

export interface NavItem { rotulo: string; ancora: string }

export interface Textos {
  header: { nav: NavItem[]; cta: string; menuAbrir: string; menuFechar: string };
  hero: {
    eyebrow: string;
    titulo: string;
    subtitulo: string;
    ctaPrimario: string;
    ctaSecundario: string;
    mensagemWhatsApp: string;
    seloRotulo: string;
    foto: Imagem;
  };
  confianca: { itens: { icone: IconName; titulo: string; texto: string }[] };
  especialidades: { marcaDagua: string; eyebrow: string; titulo: string; subtitulo: string };
  dentistas: {
    marcaDagua: string; eyebrow: string; titulo: string; subtitulo: string;
    notaConjunta: string; cta: string; mensagemWhatsApp: string;
  };
  depoimentos: { marcaDagua: string; eyebrow: string; titulo: string; anterior: string; proximo: string };
  primeiraConsulta: { marcaDagua: string; eyebrow: string; titulo: string; passos: Passo[] };
  localizacao: {
    marcaDagua: string; eyebrow: string; titulo: string;
    rotuloEndereco: string; rotuloHorarios: string; rotuloRota: string; tituloMapa: string;
  };
  ctaFinal: { titulo: string; subtitulo: string; cta: string; mensagemWhatsApp: string };
  rodape: {
    rotuloContato: string; rotuloRegistros: string; avisoLegal: string;
    responsavelTecnico: string; credito: { texto: string; url: string };
  };
  flutuante: { rotulo: string; mensagemWhatsApp: string };
  geral: { abreEmNovaAba: string; pularConteudo: string; rotuloNav: string; rotuloDiferenciais: string; rotuloPlaceholder: string };
}

export interface ClinicaConfig {
  marca: Marca;
  cores: Cores;
  contato: { instagram: { usuario: string; url: string } };
  profissionais: Profissional[];
  especialidades: Especialidade[];
  depoimentos: Depoimento[];
  agendamento: Agendamento;
  endereco: Endereco;
  textos: Textos;
  seo: Seo;
}
