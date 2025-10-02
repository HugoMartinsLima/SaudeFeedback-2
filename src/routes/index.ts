import { Router } from 'express';
import funcionarioRoutes from './funcionarioRoutes';
import setorRoutes from './setorRoutes';

const router = Router();

router.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'API de Avaliações Hospitalares está funcionando!',
    timestamp: new Date().toISOString(),
  });
});

router.use('/funcionarios', funcionarioRoutes);
router.use('/setores', setorRoutes);

export default router;
