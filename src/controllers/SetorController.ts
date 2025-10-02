import { Request, Response, NextFunction } from 'express';
import { SetorService } from '../services/SetorService';

export class SetorController {
  private setorService: SetorService;

  constructor() {
    this.setorService = new SetorService();
  }

  getSetoresMaisAvaliados = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { data_inicio, data_fim } = req.query;
      const setores = await this.setorService.getSetoresMaisAvaliados(
        data_inicio as string,
        data_fim as string
      );
      res.json({
        success: true,
        data: setores,
      });
    } catch (error) {
      next(error);
    }
  };

  getMediaGeralPorSetor = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const setores = await this.setorService.getMediaGeralPorSetor();
      res.json({
        success: true,
        data: setores,
      });
    } catch (error) {
      next(error);
    }
  };

  getTotalAvaliacoesPorSetor = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const setores = await this.setorService.getTotalAvaliacoesPorSetor();
      res.json({
        success: true,
        data: setores,
      });
    } catch (error) {
      next(error);
    }
  };

  getSetores = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const setores = await this.setorService.getSetores();
      res.json({
        success: true,
        data: setores,
      });
    } catch (error) {
      next(error);
    }
  };
}
