import { Categoria } from "../models/Categoria.js";
import categoriasRepository from "../repositories/categoriaRepository.js";

const categoriaController = {
    criar:async (req, res) =>{
        try{
            const{nome, descricao} = req.body;
            const categoria = Categoria.criar({ nome, descricao});
            const result = await categoriasRepository.criar(categoria);
            res.status(201).json({result})
        }catch (error){
            console.log(error);
            res.status(500).json({ message: 'Ocorreu um erro no servidor', errorMessage: error.message})
        }
    },

     atualzar:async (req, res) =>{ 
        try{
            const id = Number(req.query.id);
            const{nome, descricao} = req.body;
            const categoria = Categoria({ nome, descricao, id});
            const result = await categoriasRepository.editar(categoria);
            res.status(201).json({result})
        }catch (error){
            console.log(error);
            res.status(500).json({ message: 'Ocorreu um erro no servidor', errorMessage: error.message})
        }
    },

     deletar:async (req, res) =>{
        try{
            const id = Number(req.params.id);
            const result = await categoriasRepository.deletar(id);
            res.status(201).json({result})
        }catch (error){
            console.log(error);
            res.status(500).json({ message: 'Ocorreu um erro no servidor', errorMessage: error.message})
        }
    },
    selecionar:async (req, res) =>{
        try{
            const result = await categoriasRepository.selecionar();
            res.status(201).json({result})
            
        }catch (error){
            console.log(error);
            res.status(500).json({ message: 'Ocorreu um erro no servidor', errorMessage: error.message})
        }
    }
}

export default categoriaController; 

