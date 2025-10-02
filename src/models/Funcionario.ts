export interface Funcionario {
  id: number;
  nome: string;
  cargo: string;
  setor_id: number;
  ativo: boolean;
  data_cadastro: Date;
}

export interface FuncionarioAvaliacao {
  id: number;
  nome: string;
  cargo: string;
  setor: string;
  numero_avaliacoes: number;
  nota_media: number;
}

export interface FuncionarioRanking {
  melhores: FuncionarioAvaliacao[];
  piores: FuncionarioAvaliacao[];
}
