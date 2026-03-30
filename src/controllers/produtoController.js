import { Produto } from "../models/Produto.js";
import produtoRepository from "../repositories/produtoRepository.js";


const produtoController = {


  criar: async (req, res) => {
    try {

      if (!req.file) {
        return res.status(400).json({ message: 'Arquivo não enviado' });
      }


        const { idCategoria, nomeProduto, valor } = req.body;
      if (!idCategoria || idCategoria < 1 || !nomeProduto || nomeProduto.length < 3 || !valor || valor <= 0) 
        {
          return res.status(400).json({ message: 'Dados inválidos!, verifique-os e tente novamente' });
        }

const vinculoImagem = `/uploads/images/${req.file.filename}`;

        const result = await produtoRepository.insert(idCategoria, nomeProduto, valor, vinculoImagem);

      res.status(200).json({ result });

    } catch (error) {
      console.error(error);
      res.status(500).json({
        message: 'Ocorreu um erro no servidor :(',
        errorMessage: error.message
      });
    }
  },
      atualizar: async (req, res) => {
     console.log(req.body)
        try {

        const id  = Number(req.query.id);
        const {idCategoria, nomeProduto, valor} = req.body;
        

      if (!idCategoria || idCategoria < 1 || !nomeProduto || nomeProduto.length < 3 || !valor || valor <= 0) 
        {
          return res.status(400).json({ message: 'Dados inválidos!, verifique-os e tente novamente' });
        }

const resultado = await produtoRepository.update(idCategoria, nomeProduto, valor, id);
      res.status(200).json({ resultado });

        } catch (error) {
            console.error(error);
            res.status(500).json({ error: "OCORREU UM ERRO NO SERVIDOR", errorMessage: error.message });
        }

    },

    excluir : async (req, res) => {
        const id  = Number(req.params.id);
        if (!id || id <= 0) {
            return res.status(400).json({ error: "Verifique o ID fornecido e tente novamente" });
        }
        try {
            const result = await produtoRepository.delete(id);
            res.status(201).json({  result });
        }
        catch (error) {
            console.error(error);
            res.status(500).json({ error: "OCORREU UM ERRO NO SERVIDOR", errorMessage: error.message });
        }
    },

    selecionar: async (req, res) => {
        try {
            const result = await produtoRepository.selecionar();
            res.status(200).json({ result });
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: "OCORREU UM ERRO NO SERVIDOR", errorMessage: error.message });
        }
    }

}



export default produtoController;