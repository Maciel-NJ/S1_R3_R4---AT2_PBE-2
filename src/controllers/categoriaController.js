import { Categoria } from "../models/Categoria.js";
import categoriaRepository from "../repositories/categoriaRepository.js";

const categoriaController = {

    registrar: async (req, res) => {
        try {
            const { nome, descricao } = req.body;
            const categoria = Categoria.criar({ nome, descricao }); 
            const resultado = await categoriaRepository.criar(categoria); 
            res.status(201).json({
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

    editar: async (req, res) => {
        try {
            const id = Number(req.query.id); 
            const { nome, descricao } = req.body;
            const categoria = Categoria.editar({ nome, descricao}, id); 
            const resultado = await categoriaRepository.editar(categoria); 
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
            const resultado = await categoriaRepository.deletar(id); 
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
            const resultado = await categoriaRepository.selecionar();
            res.status(200).json({
                resultado
            });

        } catch (error) {
            console.log(error);
            res.status(500).json({
                message: 'Erro no server',
                error: error.message
            });
        }},
}


export default categoriaController;