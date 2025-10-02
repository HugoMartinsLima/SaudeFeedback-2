import { database } from '../config/database';
import { Setor, SetorAvaliacao, SetorEstatisticas } from '../models/Setor';

export class SetorRepository {
  async getSetoresMaisAvaliados(dataInicio?: Date, dataFim?: Date): Promise<SetorAvaliacao[]> {
    const connection = await database.getConnection();
    try {
      let query = `
        SELECT 
          s.nome,
          COUNT(a.id) as numero_avaliacoes,
          ROUND(AVG(a.nota), 2) as media_geral
        FROM setores s
        LEFT JOIN funcionarios f ON s.id = f.setor_id
        LEFT JOIN avaliacoes a ON f.id = a.funcionario_id
      `;

      const params: any = {};
      
      if (dataInicio && dataFim) {
        query += ` WHERE a.data_avaliacao BETWEEN :dataInicio AND :dataFim`;
        params.dataInicio = dataInicio;
        params.dataFim = dataFim;
      } else if (dataInicio) {
        query += ` WHERE a.data_avaliacao >= :dataInicio`;
        params.dataInicio = dataInicio;
      } else if (dataFim) {
        query += ` WHERE a.data_avaliacao <= :dataFim`;
        params.dataFim = dataFim;
      }

      query += `
        GROUP BY s.nome
        HAVING COUNT(a.id) > 0
        ORDER BY media_geral DESC, numero_avaliacoes DESC
      `;
      
      const result = await connection.execute(query, params);
      
      return result.rows?.map((row: any) => ({
        nome: row[0],
        numero_avaliacoes: row[1],
        media_geral: row[2],
      })) || [];
    } finally {
      await connection.close();
    }
  }

  async getMediaGeralPorSetor(): Promise<SetorEstatisticas[]> {
    const connection = await database.getConnection();
    try {
      const query = `
        SELECT 
          s.id as setor_id,
          s.nome,
          COUNT(a.id) as total_avaliacoes,
          ROUND(AVG(a.nota), 2) as media_geral
        FROM setores s
        LEFT JOIN funcionarios f ON s.id = f.setor_id
        LEFT JOIN avaliacoes a ON f.id = a.funcionario_id
        WHERE s.ativo = 1
        GROUP BY s.id, s.nome
        ORDER BY media_geral DESC
      `;
      
      const result = await connection.execute(query);
      
      return result.rows?.map((row: any) => ({
        setor_id: row[0],
        nome: row[1],
        total_avaliacoes: row[2],
        media_geral: row[3] || 0,
      })) || [];
    } finally {
      await connection.close();
    }
  }

  async getTotalAvaliacoesPorSetor(): Promise<SetorEstatisticas[]> {
    const connection = await database.getConnection();
    try {
      const query = `
        SELECT 
          s.id as setor_id,
          s.nome,
          COUNT(a.id) as total_avaliacoes,
          ROUND(AVG(a.nota), 2) as media_geral
        FROM setores s
        LEFT JOIN funcionarios f ON s.id = f.setor_id
        LEFT JOIN avaliacoes a ON f.id = a.funcionario_id
        WHERE s.ativo = 1
        GROUP BY s.id, s.nome
        ORDER BY total_avaliacoes DESC
      `;
      
      const result = await connection.execute(query);
      
      return result.rows?.map((row: any) => ({
        setor_id: row[0],
        nome: row[1],
        total_avaliacoes: row[2],
        media_geral: row[3] || 0,
      })) || [];
    } finally {
      await connection.close();
    }
  }

  async getSetores(): Promise<Setor[]> {
    const connection = await database.getConnection();
    try {
      const query = `
        SELECT id, nome, descricao, ativo, data_cadastro
        FROM setores
        WHERE ativo = 1
        ORDER BY nome
      `;
      
      const result = await connection.execute(query);
      
      return result.rows?.map((row: any) => ({
        id: row[0],
        nome: row[1],
        descricao: row[2],
        ativo: row[3] === 1,
        data_cadastro: row[4],
      })) || [];
    } finally {
      await connection.close();
    }
  }
}
