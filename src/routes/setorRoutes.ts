import { Router } from 'express';
import { SetorController } from '../controllers/SetorController';

const router = Router();
const setorController = new SetorController();

router.get('/mais-avaliados', setorController.getSetoresMaisAvaliados);

router.get('/media-geral', setorController.getMediaGeralPorSetor);

router.get('/total-avaliacoes', setorController.getTotalAvaliacoesPorSetor);

router.get('/', setorController.getSetores);

export default router;
