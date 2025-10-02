import { database } from '../config/database';
import { FuncionarioAvaliacao } from '../models/Funcionario';

export class FuncionarioRepository {
  async getMelhoresAvaliados(limit: number = 10): Promise<FuncionarioAvaliacao[]> {
    const connection = await database.getConnection();
    try {
      const query = `
        SELECT 
          f.id,
          f.nome,
          f.cargo,
          s.nome as setor,
          COUNT(a.id) as numero_avaliacoes,
          ROUND(AVG(a.nota), 2) as nota_media
        FROM funcionarios f
        INNER JOIN setores s ON f.setor_id = s.id
        LEFT JOIN avaliacoes a ON f.id = a.funcionario_id
        WHERE f.ativo = 1
        GROUP BY f.id, f.nome, f.cargo, s.nome
        HAVING COUNT(a.id) > 0
        ORDER BY nota_media DESC, numero_avaliacoes DESC
        FETCH FIRST :limit ROWS ONLY
      `;
      
      const result = await connection.execute(query, { limit });
      
      return result.rows?.map((row: any) => ({
        id: row[0],
        nome: row[1],
        cargo: row[2],
        setor: row[3],
        numero_avaliacoes: row[4],
        nota_media: row[5],
      })) || [];
    } finally {
      await connection.close();
    }
  }

  async getPioresAvaliados(limit: number = 10): Promise<FuncionarioAvaliacao[]> {
    const connection = await database.getConnection();
    try {
      const query = `
        SELECT 
          f.id,
          f.nome,
          f.cargo,
          s.nome as setor,
          COUNT(a.id) as numero_avaliacoes,
          ROUND(AVG(a.nota), 2) as nota_media
        FROM funcionarios f
        INNER JOIN setores s ON f.setor_id = s.id
        LEFT JOIN avaliacoes a ON f.id = a.funcionario_id
        WHERE f.ativo = 1
        GROUP BY f.id, f.nome, f.cargo, s.nome
        HAVING COUNT(a.id) > 0
        ORDER BY nota_media ASC, numero_avaliacoes DESC
        FETCH FIRST :limit ROWS ONLY
      `;
      
      const result = await connection.execute(query, { limit });
      
      return result.rows?.map((row: any) => ({
        id: row[0],
        nome: row[1],
        cargo: row[2],
        setor: row[3],
        numero_avaliacoes: row[4],
        nota_media: row[5],
      })) || [];
    } finally {
      await connection.close();
    }
  }

  async getTotalFuncionariosAtivos(): Promise<number> {
    const connection = await database.getConnection();
    try {
      const query = `
        SELECT COUNT(*) as total
        FROM funcionarios
        WHERE ativo = 1
      `;
      
      const result = await connection.execute(query);
      return (result.rows?.[0] as any)?.[0] || 0;
    } finally {
      await connection.close();
    }
  }
}
