export interface ProcessData {
  Processos: Processos;
  Retorno: string;
}

export interface Processos {
  assuntos: Assunto[];
  MotivoProcesso: string;
  dataAtuacao: string;
  interessados: unknown | null;
  unidadesProcedimentoAberto: UnidadeProcedimentoAberto[];
  sql: unknown | null;
  incra: unknown | null;
  documentos: Documento[];
  decisoes: unknown | null;
  comunicacoes: unknown | null;
  tipoProcedimento: TipoProcedimento;
  UltimoAndamento: UltimoAndamento;
  ProcedimentosRelacionados: unknown | null;
  ProcessosAnexados: unknown | null;
}

export interface Assunto {
  codigoEstruturado: string;
  descricao: string;
  estruturado: string;
}

export interface UnidadeProcedimentoAberto {
  Sigla: string;
  NomeCompleto: string;
  OrgaoSuperior: string | null;
  Logradouro: string | null;
  Bairro: string | null;
  Cep: string | null;
  Cidade: string | null;
  EnderecosEmail: EnderecoEmail[] | null;
}

export interface EnderecoEmail {
  Email: string;
  Descricao: string;
}

export interface Documento {
  numeroCodigo: string | null;
  nomeSerie: string;
  dataInformacoes: string;
  linkAcessoDE: string;
  DocumentoFormatado: string;
  sequencia: number;
}

export interface TipoProcedimento {
  IdTipoProcedimento: string;
  Nome: string;
}

export interface UltimoAndamento {
  Sigla: string;
  NomeCompleto: string;
  OrgaoSuperior: string | null;
  Logradouro: string | null;
  Bairro: string | null;
  Cep: string | null;
  Cidade: string | null;
  EnderecosEmail: EnderecoEmail[] | null;
}