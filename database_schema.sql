-- ============================================
-- Schema para Sistema de Avaliações Hospitalares
-- ============================================

-- Tabela de Setores
CREATE TABLE setores (
    id NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nome VARCHAR2(100) NOT NULL,
    descricao VARCHAR2(500),
    ativo NUMBER(1) DEFAULT 1 NOT NULL,
    data_cadastro TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
    CONSTRAINT chk_setor_ativo CHECK (ativo IN (0, 1))
);

-- Tabela de Funcionários
CREATE TABLE funcionarios (
    id NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nome VARCHAR2(200) NOT NULL,
    cargo VARCHAR2(100) NOT NULL,
    setor_id NUMBER NOT NULL,
    ativo NUMBER(1) DEFAULT 1 NOT NULL,
    data_cadastro TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
    CONSTRAINT fk_funcionario_setor FOREIGN KEY (setor_id) REFERENCES setores(id),
    CONSTRAINT chk_funcionario_ativo CHECK (ativo IN (0, 1))
);

-- Tabela de Avaliações
CREATE TABLE avaliacoes (
    id NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    funcionario_id NUMBER NOT NULL,
    nota NUMBER(1) NOT NULL,
    comentario VARCHAR2(1000),
    data_avaliacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
    ponto_coleta VARCHAR2(100) NOT NULL,
    CONSTRAINT fk_avaliacao_funcionario FOREIGN KEY (funcionario_id) REFERENCES funcionarios(id),
    CONSTRAINT chk_nota_valida CHECK (nota BETWEEN 1 AND 5)
);

-- Índices para melhorar performance
CREATE INDEX idx_funcionario_setor ON funcionarios(setor_id);
CREATE INDEX idx_funcionario_ativo ON funcionarios(ativo);
CREATE INDEX idx_avaliacao_funcionario ON avaliacoes(funcionario_id);
CREATE INDEX idx_avaliacao_data ON avaliacoes(data_avaliacao);
CREATE INDEX idx_avaliacao_nota ON avaliacoes(nota);

-- Comentários nas tabelas
COMMENT ON TABLE setores IS 'Tabela de setores do hospital';
COMMENT ON TABLE funcionarios IS 'Tabela de funcionários que podem ser avaliados';
COMMENT ON TABLE avaliacoes IS 'Tabela de avaliações feitas pelos pacientes';

-- ============================================
-- Dados de Exemplo (OPCIONAL - remover em produção)
-- ============================================

-- Inserir setores de exemplo
INSERT INTO setores (nome, descricao, ativo) VALUES ('Recepção', 'Setor de atendimento inicial', 1);
INSERT INTO setores (nome, descricao, ativo) VALUES ('Enfermagem', 'Setor de enfermeiros', 1);
INSERT INTO setores (nome, descricao, ativo) VALUES ('Médicos', 'Setor médico', 1);
INSERT INTO setores (nome, descricao, ativo) VALUES ('Laboratório', 'Setor de exames laboratoriais', 1);

COMMIT;
