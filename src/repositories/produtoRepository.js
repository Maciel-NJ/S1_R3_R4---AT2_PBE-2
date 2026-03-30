import { connection } from '../configs/Database.js';

const produtoRepository = {

    insert: async (idCategoria, nomeProduto, valor, vinculoImagem) => {
        const sql = "INSERT INTO produtos (idCategoria, nomeProduto, valorProduto, vinculoImagem) VALUES (?, ?, ?, ?)";
        const values = [idCategoria, nomeProduto, valor, vinculoImagem];
        const [rows] = await connection.execute(sql, values);
        return rows;
    },

     update: async (idCategoria, nomeProduto, valor, id) => {
        const sql = "UPDATE produtos SET idCategoria = ?, nomeProduto = ?, valorProduto = ? WHERE id = ?";
        const values = [idCategoria, nomeProduto, valor, id];
        const [rows] = await connection.execute(sql, values);
        return rows;
},
    delete: async (id) => {
        const sql = "DELETE FROM produtos WHERE id = ?";
        const values = [id];
        const [rows] = await connection.execute(sql, values);
        return rows;
    },

    selecionar: async () => {
        const sql = "SELECT * FROM produtos";
        const [rows] = await connection.execute(sql);
        return rows;
    }
};

export default produtoRepository;