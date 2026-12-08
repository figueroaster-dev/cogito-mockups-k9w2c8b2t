// Dados do detalhamento técnico-integrativo por módulo (v0.0.19).
// Material de alinhamento com o parceiro: TODOS os requisitos de API aqui são
// PROPOSTAS a validar com a I3Tech — nada descreve uma API existente ou pronta.

export type NaturezaInformacao =
  | 'Fato observado no demonstrativo'
  | 'A confirmar com a I3Tech'
  | 'Exemplo ilustrativo'

export type TipoRequisito = 'Consulta (somente leitura)' | 'Evento / gatilho' | 'Timestamps'

export interface EntidadeDados {
  nome: string
  sistema: 'CRM I3Tech' | 'ERP I3Tech' | 'Conteúdo I3Tech'
  campos: string[]
  natureza: NaturezaInformacao
}

export interface RequisitoApi {
  tipo: TipoRequisito
  descricao: string
  questoesVinculadas: number[]
}

export interface DependenciaModulo {
  questao: number
  tema: string
  porQueImporta: string
  bloqueador: boolean
}

export interface ModuloIntegracao {
  id: string
  frente: 'P1 — Primeiro MVP' | 'P2 — Segunda onda' | 'Quick Win — Escopo reduzido'
  nome: string
  sistemaOrigem: string
  objetivo: string
  escopoMvp: string[]
  entidades: EntidadeDados[]
  requisitos: RequisitoApi[]
  dependencias: DependenciaModulo[]
  metricaSucesso: string
  papelIA: string
  checklistApi: string[]
}

export const modulosData: ModuloIntegracao[] = [
  {
    id: 'modulo-sales',
    frente: 'P1 — Primeiro MVP',
    nome: 'Cogito Sales — Cotações para Destravar',
    sistemaOrigem: 'CRM I3Tech',
    objetivo:
      'Priorizar as cotações paradas no funil por pendência específica (documentos, vistoria, assinatura, análise) e sugerir a próxima ação, sempre com decisão humana do consultor.',
    escopoMvp: [
      'Fila de trabalho priorizada de cotações com bloqueio evidente.',
      'Classificação da pendência em 5 tipos: documentos do associado, documentos do veículo, vistoria, assinatura e análise operacional.',
      'Rascunho contextual de mensagem sugerido para o consultor revisar antes de enviar.',
      'Sem score preditivo: a ordem vem de regras determinísticas sobre estado atual do funil.',
    ],
    entidades: [
      {
        nome: 'Cotação',
        sistema: 'CRM I3Tech',
        campos: [
          'código da cotação (ex.: COT-8421 — formato observado no demonstrativo)',
          'etapa do funil (nomes reais observados: Recebidas, Negociação, Vistoria, Documentos, Assinatura, Análise Conferência, Aprovados, Aguardando Ativação)',
          'situação geral e substatus',
          'data do cartão e última atualização (semântica a confirmar — Questão 3)',
          'data de entrada em cada etapa (a confirmar que existe)',
          'referência comercial / origem (ex.: campanha, indicação — exemplos ilustrativos observados)',
          'região do lead',
        ],
        natureza: 'Fato observado no demonstrativo',
      },
      {
        nome: 'Lead',
        sistema: 'CRM I3Tech',
        campos: [
          'nome do lead',
          'dados de contato (a confirmar quais são expostos e com que permissão — Questão 13)',
          'consultor responsável',
          'associação / regional de origem',
        ],
        natureza: 'Fato observado no demonstrativo',
      },
      {
        nome: 'Propostas da cotação',
        sistema: 'CRM I3Tech',
        campos: [
          'uma cotação pode ter múltiplas propostas (observado no demonstrativo)',
          'mensalidade e adesão por proposta (valor protegido FIPE vs. receita da associação — delimitação a confirmar, Questão 8)',
          'qual proposta é a relevante para agregação (regra a confirmar — Questão 8)',
        ],
        natureza: 'A confirmar com a I3Tech',
      },
      {
        nome: 'Status de documentos e processos',
        sistema: 'CRM I3Tech',
        campos: [
          'status dos documentos do associado',
          'status dos documentos do veículo',
          'status da vistoria',
          'status da assinatura (envio e leitura do link — rastreamento não verificado, Questão 4)',
          'status da análise operacional / conferência',
          'fonte oficial de etapa × situação × substatus e tratamento de divergências (Questão 6)',
        ],
        natureza: 'Fato observado no demonstrativo',
      },
      {
        nome: 'Agenda vinculada ao lead',
        sistema: 'CRM I3Tech',
        campos: [
          'compromissos futuros, concluídos e cancelados por cotação ou lead',
          'tipo do compromisso (reunião, ligação, vistoria — a confirmar)',
          'consulta por integração e completude do preenchimento não verificadas (Questão 5)',
        ],
        natureza: 'A confirmar com a I3Tech',
      },
      {
        nome: 'Histórico de contatos',
        sistema: 'CRM I3Tech',
        campos: [
          'contatos registrados e vinculados à cotação',
          'rastreamento de envio, entrega, leitura e resposta (não validado — Questão 4)',
          'histórico consolidado de contato por cotação',
        ],
        natureza: 'A confirmar com a I3Tech',
      },
      {
        nome: 'Consultor e matriz de responsabilidades',
        sistema: 'CRM I3Tech',
        campos: [
          'nome, filial e equipe do consultor',
          'quem deve agir em cada pendência: consultor, analista ou outra equipe (matriz não validada — Questão 7)',
          'permissões e segregação de acesso entre consultores e regionais (Questão 13)',
        ],
        natureza: 'A confirmar com a I3Tech',
      },
    ],
    requisitos: [
      {
        tipo: 'Consulta (somente leitura)',
        descricao:
          'Listar cotações com filtros por consultor, etapa do funil, período e status de pendência (PROPOSTA — a validar com a I3Tech).',
        questoesVinculadas: [1, 6],
      },
      {
        tipo: 'Consulta (somente leitura)',
        descricao:
          'Consultar, por cotação/lead, os status de documentos do associado, do veículo, vistoria, assinatura e análise operacional (PROPOSTA — a validar com a I3Tech).',
        questoesVinculadas: [1, 6],
      },
      {
        tipo: 'Consulta (somente leitura)',
        descricao:
          'Consultar a agenda vinculada ao lead, distinguindo compromissos futuros, concluídos e cancelados (PROPOSTA — a validar com a I3Tech).',
        questoesVinculadas: [5],
      },
      {
        tipo: 'Consulta (somente leitura)',
        descricao:
          'Consultar propostas da cotação com valores de mensalidade e adesão, sem dupla contagem entre propostas alternativas (PROPOSTA — a validar com a I3Tech).',
        questoesVinculadas: [8],
      },
      {
        tipo: 'Evento / gatilho',
        descricao:
          'Mudança de etapa do funil de uma cotação (ex.: entrada em Vistoria, saída de Documentos) (PROPOSTA — a validar com a I3Tech).',
        questoesVinculadas: [1, 6],
      },
      {
        tipo: 'Evento / gatilho',
        descricao:
          'Criação ou atualização de cotação e de propostas; mudança de status de documentos, vistoria e assinatura (PROPOSTA — a validar com a I3Tech).',
        questoesVinculadas: [1],
      },
      {
        tipo: 'Evento / gatilho',
        descricao:
          'Criação, atualização ou cancelamento de compromisso na agenda vinculada ao lead (PROPOSTA — a validar com a I3Tech).',
        questoesVinculadas: [5],
      },
      {
        tipo: 'Timestamps',
        descricao:
          'Granularidade de data e hora por registro; data de entrada em cada etapa; semântica exata da "data do cartão" e da "última atualização" (PROPOSTA — a esclarecer, Questão 3).',
        questoesVinculadas: [3],
      },
      {
        tipo: 'Timestamps',
        descricao:
          'Timestamps de envio e leitura de contatos, para calcular tempo de inércia sem inferir "dias sem contato" equivocadamente (PROPOSTA — a validar, Questão 4).',
        questoesVinculadas: [4],
      },
    ],
    dependencias: [
      {
        questao: 1,
        tema: 'Integração',
        porQueImporta:
          'Definir quais APIs, eventos ou consultas suportam leitura somente leitura — bloqueador da conexão do Primeiro MVP.',
        bloqueador: true,
      },
      {
        questao: 3,
        tema: 'Datas do CRM',
        porQueImporta:
          'Sem a semântica das datas e a data de entrada por etapa, as regras de ordenação e detecção de cotações travadas não são confiáveis.',
        bloqueador: true,
      },
      {
        questao: 5,
        tema: 'Agenda',
        porQueImporta:
          'A regra "Nenhum compromisso futuro registrado" depende de consulta de agenda por integração.',
        bloqueador: true,
      },
      {
        questao: 6,
        tema: 'Status',
        porQueImporta:
          'Fonte oficial de etapa, situação e substatus define a classificação fidedigna dos 5 tipos de pendência.',
        bloqueador: true,
      },
      {
        questao: 7,
        tema: 'Responsabilidades',
        porQueImporta:
          'A matriz de responsáveis define o campo "Responsável pela próxima ação" sem cobrança indevida ao consultor.',
        bloqueador: true,
      },
      {
        questao: 8,
        tema: 'Valores',
        porQueImporta:
          'Regra da proposta relevante define "Mensalidade potencial" e "Total de adesões potenciais" sem dupla contagem.',
        bloqueador: true,
      },
      {
        questao: 13,
        tema: 'Permissões',
        porQueImporta:
          'Segregação entre associações, consultores e equipes (LGPD) é bloqueador de liberação segura do Primeiro MVP.',
        bloqueador: true,
      },
      {
        questao: 2,
        tema: 'Identificadores',
        porQueImporta:
          'Relacionamento lead → cotação → proposta garante mapeamento consistente sem duplicidade.',
        bloqueador: true,
      },
      {
        questao: 15,
        tema: 'Piloto',
        porQueImporta:
          'Amostra representativa para validar precisão das regras antes da liberação geral.',
        bloqueador: true,
      },
      {
        questao: 4,
        tema: 'Contatos',
        porQueImporta:
          'Histórico consolidado de contatos enriquece a contextualização e a minuta de mensagem (não bloqueia a fila inicial).',
        bloqueador: false,
      },
    ],
    metricaSucesso:
      'Redução do tempo de inércia entre etapas do funil e aumento de cotações recuperadas após bloqueio.',
    papelIA:
      'Regras determinísticas detectam o bloqueio objetivo e ordenam a prioridade; a IA resume o contexto situacional e redige a minuta de mensagem; o consultor revisa e decide.',
    checklistApi: [
      'Consulta de cotações com filtros (consultor, etapa, período, status)',
      'Status de documentos do associado, veículo, vistoria e assinatura por cotação',
      'Agenda por lead com compromissos futuros, concluídos e cancelados',
      'Propostas com mensalidade e adesão identificadas sem dupla contagem',
      'Eventos de mudança de etapa, atualização de cotação e agenda',
      'Timestamps com data de entrada por etapa e semântica de datas confirmada',
    ],
  },
  {
    id: 'modulo-finance',
    frente: 'P2 — Segunda onda',
    nome: 'Cogito Finance — Fila de Exceções & Reconciliação',
    sistemaOrigem: 'ERP I3Tech',
    objetivo:
      'Detectar contratos sem faturamento no período, faturas emitidas sem confirmação de registro bancário e inconsistências de conciliação, em painel de alertas com verificação humana antes de qualquer decisão.',
    escopoMvp: [
      'Painel de alertas operacionais agrupados em 4 categorias claras de exceção.',
      'Consultas e validações de dados do ERP — sem predição e sem score de risco.',
      'Verificação recomendada no ERP antes de qualquer tomada de decisão.',
    ],
    entidades: [
      {
        nome: 'Associados',
        sistema: 'ERP I3Tech',
        campos: [
          'identificação do associado e vínculo com contratos e veículos',
          'relação lead ↔ associado (integridade do ciclo a confirmar — Questão 2)',
        ],
        natureza: 'Fato observado no demonstrativo',
      },
      {
        nome: 'Veículos e Contratos',
        sistema: 'ERP I3Tech',
        campos: [
          'contrato atual e contratos encerrados no mesmo veículo (observado no demonstrativo)',
          'periodicidade, vigência e situações de transferência, isenção, renegociação e cancelamento (regras a confirmar — Questão 10)',
          'plano contratado e valores',
        ],
        natureza: 'Fato observado no demonstrativo',
      },
      {
        nome: 'Planos',
        sistema: 'ERP I3Tech',
        campos: ['nome do plano', 'valores e composição de cobrança por plano'],
        natureza: 'Exemplo ilustrativo',
      },
      {
        nome: 'Faturas',
        sistema: 'ERP I3Tech',
        campos: [
          'valor, vencimento, status e forma de pagamento',
          'composição de valores da fatura (a confirmar granularidade — Questão 11)',
          'faturas canceladas e seus motivos (observado o status; regras a confirmar — Questão 10)',
          'baixas manuais, pagamentos parciais, estornos e retornos bancários (representação a confirmar — Questão 11)',
        ],
        natureza: 'Fato observado no demonstrativo',
      },
      {
        nome: 'Relatório de associados sem faturas',
        sistema: 'ERP I3Tech',
        campos: [
          'relatório existe no ERP (observado no demonstrativo)',
          'regras que definem quando um contrato deve ter fatura no período não confirmadas (Questão 9)',
        ],
        natureza: 'Fato observado no demonstrativo',
      },
      {
        nome: 'Faturas sem registro / sem baixa',
        sistema: 'ERP I3Tech',
        campos: [
          'situação de fatura emitida sem confirmação de registro bancário (observada como dor no discovery)',
          'fonte independente de pagamentos para conciliação não validada (Questão 11)',
        ],
        natureza: 'A confirmar com a I3Tech',
      },
      {
        nome: 'Formas de pagamento',
        sistema: 'ERP I3Tech',
        campos: [
          'formas de pagamento e modos de quitação (observados no demonstrativo)',
          'cruzamento com remessa/retorno bancário (a confirmar — Questão 11)',
        ],
        natureza: 'Fato observado no demonstrativo',
      },
    ],
    requisitos: [
      {
        tipo: 'Consulta (somente leitura)',
        descricao:
          'Consultar faturas por período, associado, contrato e status, com composição de valores (PROPOSTA — a validar com a I3Tech).',
        questoesVinculadas: [9, 11],
      },
      {
        tipo: 'Consulta (somente leitura)',
        descricao:
          'Cruzamento de contratos ativos × faturas do período para identificar ausência de faturamento, com as regras de exceção definidas pela I3Tech (PROPOSTA — a validar, Questão 9).',
        questoesVinculadas: [9, 10],
      },
      {
        tipo: 'Consulta (somente leitura)',
        descricao:
          'Consultar exceções de faturamento: transferências, isenções, renegociações, cancelamentos e periodicidades (PROPOSTA — a validar, Questão 10).',
        questoesVinculadas: [10],
      },
      {
        tipo: 'Consulta (somente leitura)',
        descricao:
          'Consultar formas de pagamento e registros de quitação para distinguir fatura não paga de pagamento pendente de baixa (PROPOSTA — a validar, Questão 11).',
        questoesVinculadas: [11],
      },
      {
        tipo: 'Evento / gatilho',
        descricao:
          'Emissão, cancelamento e alteração de status de fatura; registro de pagamento ou baixa bancária (PROPOSTA — a validar com a I3Tech).',
        questoesVinculadas: [11],
      },
      {
        tipo: 'Timestamps',
        descricao:
          'Granularidade de emissão, vencimento, registro e baixa por fatura; reconstrução da posição histórica de inadimplência conforme fórmula oficial a definir (PROPOSTA — a validar, Questão 12).',
        questoesVinculadas: [12],
      },
    ],
    dependencias: [
      {
        questao: 9,
        tema: 'Cobrança esperada',
        porQueImporta:
          'As regras que definem quando um contrato deve ter fatura evitam falsos positivos em contratos novos ou com carência.',
        bloqueador: false,
      },
      {
        questao: 10,
        tema: 'Exceções financeiras',
        porQueImporta:
          'Reconhecer exceções legítimas evita rotular contratos regulares como anomalias na fila.',
        bloqueador: false,
      },
      {
        questao: 11,
        tema: 'Pagamentos',
        porQueImporta:
          'Fonte independente de pagamentos é pré-requisito para a evolução futura de reconciliação e o status "Hipótese de pagamento sem baixa".',
        bloqueador: false,
      },
      {
        questao: 12,
        tema: 'Inadimplência',
        porQueImporta:
          'Fórmula oficial (faixa de dias e títulos considerados) precisa estar definida antes de qualquer indicador.',
        bloqueador: false,
      },
      {
        questao: 2,
        tema: 'Identificadores',
        porQueImporta: 'Amarração veículo ↔ contrato ↔ fatura sem órfãos.',
        bloqueador: true,
      },
      {
        questao: 13,
        tema: 'Permissões',
        porQueImporta: 'Segregação de dados financeiros por perfil e associação (LGPD).',
        bloqueador: false,
      },
    ],
    metricaSucesso:
      'Redução de contratos ativos sem cobrança no fechamento e antecipação de falhas de remessa/retorno bancário.',
    papelIA:
      'Consultas estruturadas e cruzamento determinístico de tabelas identificam as exceções; a IA traduz dúvidas em consultas e contextualiza a inconsistência; o operador humano valida no ERP e decide.',
    checklistApi: [
      'Consulta de faturas por período, associado, contrato e status',
      'Regras oficiais de faturamento esperada por contrato (Questão 9)',
      'Registro estruturado de exceções (isenção, renegociação, transferência)',
      'Formas de pagamento, quitação e retornos bancários representados',
      'Eventos de emissão, cancelamento e baixa de fatura',
      'Timestamps por fatura compatíveis com a fórmula de inadimplência (Questão 12)',
    ],
  },
  {
    id: 'modulo-help',
    frente: 'Quick Win — Escopo reduzido',
    nome: 'Cogito Help — Assistência Contextual por Fluxo',
    sistemaOrigem: 'Conteúdo e documentação da I3Tech',
    objetivo:
      'Reduzir dúvidas repetitivas com orientação rápida por tela/fluxo, com fonte oficial indicada e transparência sobre regras ainda dependentes de validação.',
    escopoMvp: [
      'Orientação com passos numerados e fonte oficial indicada.',
      'Escopo reduzido e de baixo risco, sem escrita em CRM/ERP.',
      'Depende de mapeamento dos conteúdos de suporte existentes na I3Tech.',
    ],
    entidades: [
      {
        nome: 'Base de conhecimento oficial',
        sistema: 'Conteúdo I3Tech',
        campos: [
          'manuais, tutoriais, vídeos e procedimentos homologados',
          'quais fontes são oficiais, onde estão armazenadas e como serão acessadas (Questão 14)',
          'quem mantém cada conteúdo atualizado (Questão 14)',
        ],
        natureza: 'A confirmar com a I3Tech',
      },
      {
        nome: 'Glossário operacional CRM × ERP',
        sistema: 'Conteúdo I3Tech',
        campos: [
          'diferenças de status operacional entre CRM e ERP (dor observada no discovery)',
          'alçadas de aprovação por papel (matriz vinculada à Questão 7)',
        ],
        natureza: 'A confirmar com a I3Tech',
      },
    ],
    requisitos: [
      {
        tipo: 'Consulta (somente leitura)',
        descricao:
          'Acesso às fontes oficiais de conhecimento (formato, repositório e modo de consumo a definir) (PROPOSTA — a validar com a I3Tech, Questão 14).',
        questoesVinculadas: [14],
      },
      {
        tipo: 'Consulta (somente leitura)',
        descricao:
          'Metadados por artigo: data de atualização, responsável e fluxo/tela a que se aplica (PROPOSTA — a validar, Questão 14).',
        questoesVinculadas: [14],
      },
      {
        tipo: 'Evento / gatilho',
        descricao:
          'Nenhum evento do CRM/ERP é necessário para o Help no escopo do Quick Win — o contexto vem da tela em que o usuário se encontra.',
        questoesVinculadas: [],
      },
      {
        tipo: 'Timestamps',
        descricao:
          'Data de atualização de cada conteúdo, para não divulgar procedimento desatualizado (PROPOSTA — a validar, Questão 14).',
        questoesVinculadas: [14],
      },
    ],
    dependencias: [
      {
        questao: 14,
        tema: 'Conhecimento',
        porQueImporta:
          'Sem as fontes oficiais homologadas e seus responsáveis, a base do Help não pode ser montada sem risco de inventar processos.',
        bloqueador: false,
      },
      {
        questao: 7,
        tema: 'Responsabilidades',
        porQueImporta: 'A matriz de alçadas sustenta as respostas sobre "quem aprova o quê".',
        bloqueador: false,
      },
      {
        questao: 13,
        tema: 'Permissões',
        porQueImporta: 'Conteúdo exibido deve respeitar a segregação de perfis e regionais.',
        bloqueador: false,
      },
    ],
    metricaSucesso:
      'Queda em chamados de suporte interno para dúvidas básicas de navegação e preenchimento.',
    papelIA:
      'Busca semântica de artigos de ajuda e geração de roteiros passo a passo orientados à tela atual, sempre com a fonte oficial indicada.',
    checklistApi: [
      'Fontes oficiais de conhecimento acessíveis e identificadas (Questão 14)',
      'Metadados de versão/atualização por artigo',
      'Mapeamento conteúdo ↔ tela/fluxo do sistema',
      'Nenhum acesso de escrita necessário no escopo do Quick Win',
    ],
  },
]

export const naturezaStyles: Record<NaturezaInformacao, string> = {
  'Fato observado no demonstrativo': 'bg-emerald-50 text-emerald-800 border-emerald-200',
  'A confirmar com a I3Tech': 'bg-amber-50 text-amber-900 border-amber-200',
  'Exemplo ilustrativo': 'bg-gray-100 text-gray-700 border-gray-300',
}

export const tipoRequisitoStyles: Record<TipoRequisito, string> = {
  'Consulta (somente leitura)': 'bg-blue-50 text-blue-800 border-blue-200',
  'Evento / gatilho': 'bg-purple-50 text-purple-800 border-purple-200',
  Timestamps: 'bg-indigo-50 text-indigo-900 border-indigo-200',
}

export const propositoSecao =
  'Material de alinhamento técnico com o parceiro para avaliação da integração com o CRM — requisitos propostos, não confirmados.'

export const glossario =
  'Nesta seção mantemos três níveis de informação: (1) fatos observados no demonstrativo — o que existe na interface do CRM/ERP e foi visto durante o discovery; (2) itens "A confirmar com a I3Tech" — hipóteses, campos ou comportamentos cuja existência ou semântica não foi verificada; (3) exemplos ilustrativos — dados fictícios usados apenas para compor a leitura do protótipo, que não evidenciam capacidade existente. Todos os requisitos de API listados são PROPOSTAS para discussão, jamais descrições de APIs prontas.'

export interface LegendaConfiabilidade {
  rotulo: string
  cor: string
}

export const legendaConfiabilidade: LegendaConfiabilidade[] = [
  { rotulo: 'Fato observado no demonstrativo', cor: 'bg-emerald-500' },
  { rotulo: 'A confirmar com a I3Tech', cor: 'bg-amber-500' },
  { rotulo: 'Exemplo ilustrativo', cor: 'bg-gray-400' },
]
