import { SetorRepository } from '../repositories/SetorRepository';
import { Setor, SetorAvaliacao, SetorEstatisticas } from '../models/Setor';

export class SetorService {
  private setorRepository: SetorRepository;

  constructor() {
    this.setorRepository = new SetorRepository();
  }

  async getSetoresMaisAvaliados(dataInicio?: string, dataFim?: string): Promise<SetorAvaliacao[]> {
    const inicio = dataInicio ? new Date(dataInicio) : undefined;
    const fim = dataFim ? new Date(dataFim) : undefined;
    
    return await this.setorRepository.getSetoresMaisAvaliados(inicio, fim);
  }

  async getMediaGeralPorSetor(): Promise<SetorEstatisticas[]> {
    return await this.setorRepository.getMediaGeralPorSetor();
  }

  async getTotalAvaliacoesPorSetor(): Promise<SetorEstatisticas[]> {
    return await this.setorRepository.getTotalAvaliacoesPorSetor();
  }

  async getSetores(): Promise<Setor[]> {
    return await this.setorRepository.getSetores();
  }
}
