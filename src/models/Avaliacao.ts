export interface Avaliacao {
  id: number;
  funcionario_id: number;
  nota: number;
  comentario?: string;
  data_avaliacao: Date;
  ponto_coleta: string;
}

export interface FiltroData {
  data_inicio?: Date;
  data_fim?: Date;
}
