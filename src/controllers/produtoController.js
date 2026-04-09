import { Produto } from "../models/Produto.js";
import produtoRepository from "../repositories/produtoRepository.js";

const produtoController = {
    registrar: async (req, res) => {
        try {
            const nome = String(req.body.nome);
            const idCategoria = Number(req.body.idCategoria); 
            const valor = Number(req.body.valor); 
            const caminhoImage = `/uploads/image/${req.file.filename}`;

            const produto = Produto.criar({ idCategoria, nome, valor, caminhoImage });

            console.log({ idCategoria, nome, valor, caminhoImage });
            console.log(produto);
            const resultado = await produtoRepository.criar(produto);
            res.status(201).json(resultado);
        } catch (error) {
            console.log(error);
            res.status(500).json({ message: 'Erro no server', error: error.message });
        }
    },

    editar: async (req, res) => {
        try {
            const id = Number(req.query.id); 
            const { nome, valor } = req.body;
            const produto = Produto.editar({ nome, valor }, id); 
            const resultado = await produtoRepository.editar(produto); 
            res.status(200).json({
                resultado
            });

        } catch (error) {
            console.log(error);
            res.status(500).json({
                message: 'Erro no server',
                error: error.message
            });
        }
    },

    deletar: async (req, res) => {
        try {
            const id = Number(req.params.id); 
            const resultado = await produtoRepository.deletar(id); 
            res.status(200).json({
                resultado
            });

        } catch (error) {
            console.log(error);
            res.status(500).json({
                message: 'Erro no server',
                error: error.message
            });
        }
    },

    selecionar: async (req, res) => {
        try {
            const resultado = await produtoRepository.selecionar();
            res.status(200).json({
                resultado
            });

        } catch (error) {
            console.log(error);
            res.status(500).json({
                message: 'Erro no server',
                error: error.message
            });
    }}
}

export default produtoController;