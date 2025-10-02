import { Request, Response, NextFunction } from 'express';
import { FuncionarioService } from '../services/FuncionarioService';

export class FuncionarioController {
  private funcionarioService: FuncionarioService;

  constructor() {
    this.funcionarioService = new FuncionarioService();
  }

  getRanking = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 10;
      const ranking = await this.funcionarioService.getRanking(limit);
      res.json({
        success: true,
        data: ranking,
      });
    } catch (error) {
      next(error);
    }
  };

  getMelhoresAvaliados = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 10;
      const melhores = await this.funcionarioService.getMelhoresAvaliados(limit);
      res.json({
        success: true,
        data: melhores,
      });
    } catch (error) {
      next(error);
    }
  };

  getPioresAvaliados = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 10;
      const piores = await this.funcionarioService.getPioresAvaliados(limit);
      res.json({
        success: true,
        data: piores,
      });
    } catch (error) {
      next(error);
    }
  };

  getTotalAtivos = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const total = await this.funcionarioService.getTotalFuncionariosAtivos();
      res.json({
        success: true,
        data: {
          total_funcionarios_ativos: total,
        },
      });
    } catch (error) {
      next(error);
    }
  };
}
