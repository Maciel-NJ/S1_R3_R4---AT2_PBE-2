export class Produto{ 
    #id;
    #idCategoria;
    #nome;
    #valor;
    #caminhoImagem;
    #dataCad; 
    
    constructor( pIdCategoria, pNome, pValor, pCaminhoImagem, pId ){
        this.idCategoria = pIdCategoria;
        this.nome = pNome; 
        this.valor = pValor;
        this.caminhoImagem = pCaminhoImagem;
        this.id = pId; 
    }

    get idCategoria(){
        return this.#idCategoria;
    }   
    set idCategoria(value){
        this.#validarIdCategoria(value);
        this.#idCategoria = value; 
    }   
    get nome(){
        return this.#nome;
    }
    set nome(value){
        this.#validarNome(value); 
        this.#nome = value; 
    }
    get valor(){
        return this.#valor;
    }
    set valor(value){
        this.#validarValor(value);
        this.#valor = value; 
    }
    get caminhoImagem(){
        return this.#caminhoImagem;
    }
    set caminhoImagem(value){
        this.#validarCaminhoImagem(value);
        this.#caminhoImagem = value; 
    }
    get id(){
        return this.#id;
    }
    set id(value){
        this.#validarId(value);
        this.#id = value; 
    }
    #validarIdCategoria(value){ 
        if(value <= 0 ){
            throw new Error('O valor do ID da categoria não corresponde ao necessário.');
        }   
    }
    #validarNome(value){
        if(!value || value.trim().length < 3 || value.trim().length > 150){
            throw new Error('O campo nome é obrigatório e deve conter entre 3 e 150 caracteres.');
        }
    }
    #validarValor(value){
        if(value <= 0){
            throw new Error('O campo valor é obrigatório, e deve ser positivo!');
        }
    }
    #validarCaminhoImagem(value){
        if(value && (value.trim().length < 10 || value.trim().length > 255)){
            throw new Error('O campo caminho da imagem deve conter entre 10 e 255 caracteres.');
        }
    }
    #validarId(value){ 
        if(value && value <= 0 ){
            throw new Error('O campo ID deve ser um número positivo.');
        }
    }
    static criar(dados){
        return new Produto(dados.idCategoria, dados.nome, dados.valor, dados.caminhoImagem, null); 
    }
    static editar(dados, id){
        return new Produto(dados.idCategoria, dados.nome, dados.valor, dados.caminhoImagem, id);
    }
}
