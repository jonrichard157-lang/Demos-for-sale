/**
 * ÚNICO arquivo a editar para adaptar a demo a outra clínica.
 * Componentes não contêm texto, cor ou link próprios — tudo vem daqui.
 *
 * Convenções:
 * - *palavra* em títulos = ênfase em itálico.
 * - TEXTO_PROVISORIO = conteúdo a confirmar com a clínica antes de publicar.
 * - Imagens com `src: ''` exibem placeholder com a descrição da foto esperada.
 */
import type { ClinicaConfig } from '../types/clinica';

export const clinica: ClinicaConfig = {
  marca: {
    nome: 'Odontologia Cabrera',
    nomeDestaque: 'Cabrera',
    posicionamento: 'Odontologia Humanizada',
    fontes: {
      titulo: "'Fraunces', Georgia, serif",
      corpo: "'DM Sans', system-ui, sans-serif",
      googleFontsUrl:
        'https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600&family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;1,9..144,400;1,9..144,500&display=swap',
    },
  },

  cores: {
    rosa: '#D29AA4',
    rosaEscuro: '#BD7F8F',
    rosaPastel: '#EFDCDE',
    creme: '#FAF2F2',
    vinho: '#6B2B43',
    vinhoEscuro: '#2A1220',
  },

  contato: {
    instagram: { usuario: '@odontologia_cabrera', url: 'https://www.instagram.com/odontologia_cabrera/' },
  },

  profissionais: [
    {
      nome: 'Dra. Júlia Cabrera',
      registro: 'CRO-SP 120.178',
      // TEXTO_PROVISORIO — confirmar formação e especializações
      bio: 'Cirurgiã-dentista com olhar atento para o conforto de cada paciente. Conduz os tratamentos com calma, explicando cada etapa antes de começar.',
      foto: {
        src: '/img/retrato-loira.webp',
        alt: 'Retrato da Dra. Júlia Cabrera sorrindo no consultório',
        ratio: '4/5',
        placeholder: 'Retrato individual da Dra. Júlia — meio corpo, fundo claro, luz natural (4:5)',
      },
    },
    {
      nome: 'Dra. Vitória Cabrera',
      registro: 'CRO-SP 154.284',
      // TEXTO_PROVISORIO — confirmar formação e especializações
      bio: 'Cirurgiã-dentista dedicada a sorrisos saudáveis e naturais. Acredita que uma boa consulta começa por ouvir, sem pressa e sem julgamentos.',
      foto: {
        src: '/img/retrato-ruiva.webp',
        alt: 'Retrato da Dra. Vitória Cabrera sorrindo no consultório',
        ratio: '4/5',
        placeholder: 'Retrato individual da Dra. Vitória — meio corpo, fundo claro, luz natural (4:5)',
      },
    },
  ],

  especialidades: [
    {
      id: 'ortodontia', icone: 'ortodontia', nome: 'Ortodontia',
      descricao: 'Aparelhos e alinhadores para corrigir a posição dos dentes, com acompanhamento próximo em cada fase.',
      cta: 'Quero saber mais',
      mensagemWhatsApp: 'Olá! Vim pelo site e quero saber sobre Ortodontia.',
      // Exemplo de imagem opcional — preencha src com '/img/esp-ortodontia.webp' (4:3)
      // imagem: { src: '', alt: 'Paciente usando alinhador transparente', ratio: '4/3', placeholder: 'Alinhador ou aparelho em close (4:3)' },
    },
    {
      id: 'proteses', icone: 'protese', nome: 'Próteses e Coroas',
      descricao: 'Reabilitação de dentes perdidos ou desgastados, devolvendo função, conforto e naturalidade ao sorriso.',
      cta: 'Quero saber mais',
      mensagemWhatsApp: 'Olá! Vim pelo site e quero saber sobre Próteses e Coroas.',
    },
    {
      id: 'endodontia', icone: 'endodontia', nome: 'Endodontia',
      descricao: 'Tratamento de canal feito com cuidado e anestesia adequada, para aliviar a dor e preservar o dente.',
      cta: 'Quero saber mais',
      mensagemWhatsApp: 'Olá! Vim pelo site e quero saber sobre Endodontia (tratamento de canal).',
    },
    {
      id: 'clinica-geral', icone: 'clinica', nome: 'Clínica Geral',
      descricao: 'Limpeza, restaurações e check-ups regulares: a base de um sorriso saudável para toda a família.',
      cta: 'Quero saber mais',
      mensagemWhatsApp: 'Olá! Vim pelo site e quero saber sobre Clínica Geral.',
    },
    {
      id: 'estetica', icone: 'estetica', nome: 'Clareamento e Estética',
      descricao: 'Clareamento, facetas e ajustes de forma pensados para realçar o seu sorriso — sem perder a naturalidade.',
      cta: 'Quero saber mais',
      mensagemWhatsApp: 'Olá! Vim pelo site e quero saber sobre Clareamento e Estética Dental.',
    },
  ],

  // TEXTO_PROVISORIO — substituir por depoimentos reais autorizados pelos pacientes
  depoimentos: [
    {
      texto: 'TEXTO_PROVISORIO — Sempre tive medo de dentista, e aqui foi a primeira vez que me senti tranquila do começo ao fim. Explicaram tudo com muita paciência.',
      autor: 'Paciente A.', detalhe: 'Clínica Geral',
    },
    {
      texto: 'TEXTO_PROVISORIO — Fiz meu tratamento de ortodontia e o acompanhamento foi impecável. Atendimento carinhoso e muito profissional.',
      autor: 'Paciente B.', detalhe: 'Ortodontia',
    },
    {
      texto: 'TEXTO_PROVISORIO — Consultório lindo, pontualidade e um cuidado que a gente sente. Recomendo de olhos fechados.',
      autor: 'Paciente C.', detalhe: 'Estética Dental',
    },
  ],

  agendamento: {
    whatsapp: { numero: '5515996409828', numeroExibicao: '(15) 99640-9828' },
    plataformaExterna: {
      ativo: false, // ligar quando houver agenda online (ex.: Doctoralia)
      nome: '',
      url: '',
      rotulo: 'Agendar online',
    },
  },

  endereco: {
    logradouro: 'Av. Eng. Carlos Reinaldo Mendes, 3200',
    bairro: 'Alto da Boa Vista',
    cidade: 'Sorocaba',
    uf: 'SP',
    cep: '18013-280',
    complemento: 'Sala 606',
    referencia: 'Condomínio Illimité Empresarial',
    // Coordenadas aproximadas — conferir no Google Maps antes de publicar
    geo: { lat: -23.4764, lng: -47.4268 },
    mapsQuery: 'Av. Eng. Carlos Reinaldo Mendes, 3200, Sorocaba - SP, 18013-280',
    // TEXTO_PROVISORIO — confirmar horários com a clínica
    horarios: [
      { dias: 'Segunda a sexta', horas: '8h às 19h' },
      { dias: 'Sábado', horas: '8h às 12h' },
    ],
  },

  textos: {
    header: {
      nav: [
        { rotulo: 'Especialidades', ancora: 'especialidades' },
        { rotulo: 'As Dentistas', ancora: 'dentistas' },
        { rotulo: 'Depoimentos', ancora: 'depoimentos' },
        { rotulo: 'Primeira consulta', ancora: 'primeira-consulta' },
        { rotulo: 'Localização', ancora: 'localizacao' },
      ],
      cta: 'Agendar no WhatsApp',
      menuAbrir: 'Abrir menu',
      menuFechar: 'Fechar menu',
    },
    hero: {
      eyebrow: 'Dentista em Sorocaba · Alto da Boa Vista',
      titulo: 'Cuidar do seu sorriso com *carinho* e precisão',
      subtitulo: 'Odontologia humanizada, conduzida por duas dentistas que atendem juntas — com escuta, calma e tratamentos explicados do início ao fim.',
      ctaPrimario: 'Agendar avaliação',
      ctaSecundario: 'Ver especialidades',
      mensagemWhatsApp: 'Olá! Vim pelo site e gostaria de agendar uma avaliação.',
      seloRotulo: 'Profissionais registradas',
      foto: {
        src: '/img/hero-duas.webp',
        alt: 'Dra. Júlia e Dra. Vitória Cabrera juntas no consultório',
        ratio: '4/5',
        placeholder: 'Foto das duas dentistas juntas, sorrindo, no consultório — vertical 4:5, mín. 1200×1500',
      },
    },
    confianca: {
      itens: [
        { icone: 'shield', titulo: 'CROs registrados', texto: 'Duas profissionais habilitadas no CRO-SP' },
        { icone: 'heart', titulo: 'Atendimento humanizado', texto: 'Sem pressa, com escuta e acolhimento' },
        { icone: 'chat', titulo: 'Agende pelo WhatsApp', texto: 'Resposta rápida, direto com a clínica' },
        { icone: 'pin', titulo: 'Localização central', texto: 'Alto da Boa Vista, fácil acesso' },
      ],
    },
    especialidades: {
      marcaDagua: 'Especialidades',
      eyebrow: 'O que fazemos',
      titulo: 'Tratamentos para cada *fase* do seu sorriso',
      subtitulo: 'Do check-up à reabilitação, tudo no mesmo lugar e com a mesma atenção.',
    },
    dentistas: {
      marcaDagua: 'Dentistas',
      eyebrow: 'Quem cuida de você',
      titulo: 'Duas dentistas, *um só* cuidado',
      subtitulo: 'Júlia e Vitória atendem em conjunto: cada caso é discutido a quatro mãos, para você receber o melhor das duas.',
      notaConjunta: 'Agenda única — você fala com a clínica e nós organizamos o melhor atendimento para o seu caso.',
      cta: 'Agendar com a clínica',
      mensagemWhatsApp: 'Olá! Vim pelo site e gostaria de agendar uma consulta com as doutoras.',
    },
    depoimentos: {
      marcaDagua: 'Depoimentos',
      eyebrow: 'Quem já passou por aqui',
      titulo: 'Sorrisos que *contam* a nossa história',
      anterior: 'Depoimento anterior',
      proximo: 'Próximo depoimento',
    },
    primeiraConsulta: {
      marcaDagua: 'Consulta',
      eyebrow: 'Sem surpresas',
      titulo: 'Como é a sua *primeira* consulta',
      passos: [
        { titulo: 'Mensagem no WhatsApp', descricao: 'Você chama a clínica, conta o que precisa e escolhe o melhor horário.' },
        { titulo: 'Conversa e escuta', descricao: 'Antes de qualquer procedimento, ouvimos sua história, suas dúvidas e seus receios.' },
        { titulo: 'Avaliação completa', descricao: 'Exame clínico cuidadoso para entender a saúde do seu sorriso como um todo.' },
        { titulo: 'Plano claro', descricao: 'Você recebe um plano de tratamento explicado, com etapas, prazos e valores.' },
      ],
    },
    localizacao: {
      marcaDagua: 'Localização',
      eyebrow: 'Onde estamos',
      titulo: 'Fácil de *chegar*, bom de voltar',
      rotuloEndereco: 'Endereço',
      rotuloHorarios: 'Horários de atendimento',
      rotuloRota: 'Abrir rota no Google Maps',
      tituloMapa: 'Mapa com a localização da Odontologia Cabrera em Sorocaba',
    },
    ctaFinal: {
      titulo: 'Seu sorriso merece um cuidado *sem pressa*',
      subtitulo: 'Mande uma mensagem e agende sua avaliação. A gente responde rapidinho.',
      cta: 'Agendar pelo WhatsApp',
      mensagemWhatsApp: 'Olá! Vim pelo site e gostaria de agendar uma avaliação.',
    },
    rodape: {
      rotuloContato: 'Contato',
      rotuloRegistros: 'Responsáveis técnicas',
      avisoLegal: 'As informações deste site têm caráter informativo e não substituem a avaliação clínica presencial. Resultados variam de acordo com cada paciente.',
      responsavelTecnico: 'Cirurgiãs-dentistas',
      credito: { texto: 'Site por Seu Estúdio', url: '#' }, // TEXTO_PROVISORIO — nome/link do estúdio
    },
    flutuante: {
      rotulo: 'Conversar no WhatsApp',
      mensagemWhatsApp: 'Olá! Vim pelo site e gostaria de agendar uma avaliação.',
    },
    geral: {
      abreEmNovaAba: '(abre em nova aba)',
      pularConteudo: 'Pular para o conteúdo',
      rotuloNav: 'Principal',
      rotuloDiferenciais: 'Diferenciais',
      rotuloPlaceholder: 'Placeholder de foto',
    },
  },

  seo: {
    title: 'Dentista em Sorocaba | Odontologia Cabrera — Odontologia Humanizada',
    description: 'Dentista em Sorocaba no Alto da Boa Vista. Ortodontia, próteses, canal, clínica geral e estética dental com atendimento humanizado. Agende pelo WhatsApp.',
    url: 'https://odontologiacabrera.com.br/', // TEXTO_PROVISORIO — domínio final
    ogImage: '/img/og.jpg', // 1200×630 — foto das dentistas com o logo
    locale: 'pt_BR',
    themeColor: '#FAF2F2',
    indexar: false, // demo: não aparece no Google até a clínica aprovar
  },
};
