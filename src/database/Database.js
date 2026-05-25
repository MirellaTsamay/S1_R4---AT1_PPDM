import * as SQLite from 'expo-sqlite';

// Criar ou abrir o banco de dados
const db = SQLite.openDatabaseSync('contatos13.db');

// Função para inicializar o banco de dados, criando a tabela se não existir.
export const initDatabase = async () => {
    await db.execAsync(`
        CREATE TABLE IF NOT EXISTS contatos (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nome TEXT NOT NULL,
            telefone TEXT NOT NULL
        );
    `);
};

// Função para salvar um novo contato.
export const saveContato = async (nome, telefone) => {
  let result = await db.runAsync('INSERT INTO contatos (nome, telefone) VALUES (?, ?);', nome, telefone);
  return result.lastInsertRowId;
};

// Função para Atualizar um contato existente.
export const updateContato = async (id, nome, telefone) => {
  let result = await db.runAsync('UPDATE contatos SET nome = ?, telefone = ? WHERE id = ?;', nome, telefone, id);
  return result.rowsAffected;
};

// Função para listar todos os contatos.
export const listContatos = async () => {
  let result = await db.getAllAsync('SELECT id, nome, telefone FROM contatos ORDER BY nome ASC;');
  return result;
};

// Função para deletar um contato existente.
export const deleteContato = async (id) => {
  let result = await db.runAsync('DELETE FROM contatos WHERE id = ?;', id);
  return result.rowsAffected;
};