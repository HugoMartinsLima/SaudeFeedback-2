import { FuncionarioRepository } from '../repositories/FuncionarioRepository';
import { FuncionarioRanking } from '../models/Funcionario';

export class FuncionarioService {
  private funcionarioRepository: FuncionarioRepository;

  constructor() {
    this.funcionarioRepository = new FuncionarioRepository();
  }

  async getRanking(limit: number = 10): Promise<FuncionarioRanking> {
    const [melhores, piores] = await Promise.all([
      this.funcionarioRepository.getMelhoresAvaliados(limit),
      this.funcionarioRepository.getPioresAvaliados(limit),
    ]);

    return {
      melhores,
      piores,
    };
  }

  async getMelhoresAvaliados(limit: number = 10) {
    return await this.funcionarioRepository.getMelhoresAvaliados(limit);
  }

  async getPioresAvaliados(limit: number = 10) {
    return await this.funcionarioRepository.getPioresAvaliados(limit);
  }

  async getTotalFuncionariosAtivos(): Promise<number> {
    return await this.funcionarioRepository.getTotalFuncionariosAtivos();
  }
}
