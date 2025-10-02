import oracledb from 'oracledb';
import dotenv from 'dotenv';

dotenv.config();

const dbConfig = {
  user: process.env.ORACLE_USER || '',
  password: process.env.ORACLE_PASSWORD || '',
  connectString: process.env.ORACLE_CONNECTION_STRING || '',
  poolMin: parseInt(process.env.ORACLE_POOL_MIN || '2'),
  poolMax: parseInt(process.env.ORACLE_POOL_MAX || '10'),
  poolIncrement: parseInt(process.env.ORACLE_POOL_INCREMENT || '1'),
};

class Database {
  private pool: oracledb.Pool | null = null;

  async initialize(): Promise<void> {
    try {
      this.pool = await oracledb.createPool(dbConfig);
      console.log('✅ Conexão com Oracle Database estabelecida com sucesso');
    } catch (error) {
      console.error('❌ Erro ao conectar com Oracle Database:', error);
      throw error;
    }
  }

  async getConnection(): Promise<oracledb.Connection> {
    if (!this.pool) {
      throw new Error('Pool de conexões não inicializado. Execute initialize() primeiro.');
    }
    return await this.pool.getConnection();
  }

  async close(): Promise<void> {
    if (this.pool) {
      await this.pool.close();
      console.log('✅ Pool de conexões Oracle fechado');
    }
  }
}

export const database = new Database();
