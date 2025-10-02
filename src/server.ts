import app from './app';
import { database } from './config/database';

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await database.initialize();
    
    app.listen(PORT, () => {
      console.log(`🚀 Servidor rodando na porta ${PORT}`);
      console.log(`📍 Health check: http://localhost:${PORT}/api/health`);
      console.log(`\n📋 Rotas disponíveis:`);
      console.log(`   [Funcionários]`);
      console.log(`   GET /api/funcionarios/ranking - Ranking completo (melhores e piores)`);
      console.log(`   GET /api/funcionarios/melhores - Melhores avaliados`);
      console.log(`   GET /api/funcionarios/piores - Piores avaliados`);
      console.log(`   GET /api/funcionarios/total-ativos - Total de funcionários ativos`);
      console.log(`\n   [Setores]`);
      console.log(`   GET /api/setores/mais-avaliados - Setores mais bem avaliados`);
      console.log(`   GET /api/setores/media-geral - Média geral por setor`);
      console.log(`   GET /api/setores/total-avaliacoes - Total de avaliações por setor`);
      console.log(`   GET /api/setores - Lista todos os setores`);
    });
  } catch (error) {
    console.error('❌ Erro ao iniciar servidor:', error);
    process.exit(1);
  }
}

process.on('SIGTERM', async () => {
  console.log('⚠️  SIGTERM recebido. Fechando servidor...');
  await database.close();
  process.exit(0);
});

process.on('SIGINT', async () => {
  console.log('⚠️  SIGINT recebido. Fechando servidor...');
  await database.close();
  process.exit(0);
});

startServer();
