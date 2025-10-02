export interface Setor {
  id: number;
  nome: string;
  descricao?: string;
  ativo: boolean;
  data_cadastro: Date;
}

export interface SetorAvaliacao {
  nome: string;
  numero_avaliacoes: number;
  media_geral: number;
}

export interface SetorEstatisticas {
  setor_id: number;
  nome: string;
  total_avaliacoes: number;
  media_geral: number;
}
