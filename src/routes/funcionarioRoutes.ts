import { Router } from 'express';
import { FuncionarioController } from '../controllers/FuncionarioController';

const router = Router();
const funcionarioController = new FuncionarioController();

router.get('/ranking', funcionarioController.getRanking);

router.get('/melhores', funcionarioController.getMelhoresAvaliados);

router.get('/piores', funcionarioController.getPioresAvaliados);

router.get('/total-ativos', funcionarioController.getTotalAtivos);

export default router;
