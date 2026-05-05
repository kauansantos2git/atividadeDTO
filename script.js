class PedidoDTO {
    constructor(cliente, telefone, doce, bebida, precoDoce, precoBebida){
        this.cliente = cliente;
        this.telefone = telefone;
        this.doce = doce;
        this.bebida = bebida;
        this.precoDoce = precoDoce;
        this.precoBebida = precoBebida;
        this.precoTotal = precoDoce + precoBebida;
    }

    validar(){
        if(!this.cliente){
            throw new Error("Nome obrigatório");
        }

        if(!this.doce){
            throw new Error("Doce obrigatório");
        }

        if(!this.bebida){
            throw new Error("Bebida obrigatório");
        }

        if(!this.telefone){
            throw new Error("Telefone obrigatório");
        }

        if(isNaN(this.precoDoce)|| this.precoDoce <= 0){
            throw new Error("Preço inválido");
        }

        if(isNaN(this.precoBebida)|| this.precoBebida <= 0){
            throw new Error("Preço inválido");
        }
        return true;
    }
}

let pedidos = [];

const precosDoces = {
    "Brigadeiro":15,
    "Bolo de Cenoura":25,
    "Bolo de Laranja":25,
    "Palha Italiana":20,
    "Copo da Felicidade":30
};

const precosBebidas = {
    "Café":10,
    "Suco":12,
    "Refrigerante":14
}

document.getElementById("doce").addEventListener("change", function(){
    document.getElementById("precoDoce").value = precosDoces[this.value] || "";
})

document.getElementById("bebida").addEventListener("change", function(){
    document.getElementById("precoBebida").value = precosBebidas[this.value] || "";
});

function adicionarPedido(){
    try{
        const cliente = document.getElementById("cliente").value;
        const telefone = document.getElementById("telefone").value;
        const doce = document.getElementById("doce").value;
        const bebida = document.getElementById("bebida").value;
        const precoDoce = parseFloat(document.getElementById("precoDoce").value);
        const precoBebida = parseFloat(document.getElementById("precoBebida").value); 

        const pedido = new PedidoDTO(cliente, telefone, doce, bebida, precoDoce, precoBebida);
        pedido.validar();

        let precoTotal = precoBebida + precoDoce;

        pedidos.push(pedido);

        atualizarLista();

        document.getElementById("cliente").value = "";
        document.getElementById("telefone").value = "";
        document.getElementById("doce").value = "";
        document.getElementById("bebida").value = "";
        document.getElementById("precoDoce").value = "";
        document.getElementById("precoBebida").value = "";
    } catch (erro) {
        alert(erro.message);
    }
}

function atualizarLista(){
    const lista = document.getElementById("listaPedidos");
    lista.innerHTML = "";

    pedidos.forEach((p) => {
        const li = document.createElement("li");

        li.innerHTML = `
            Cliente: ${p.cliente} <br>
            Doce: ${p.doce} <br>
            Bebida: ${p.bebida} <br>
            Preço do doce: R$ ${p.precoDoce.toFixed(2)} <br>
            Preço da bebida: R$ ${p.precoBebida.toFixed(2)} <br>
            Preço Total: R$ ${p.precoTotal.toFixed(2)}
        `;

        lista.appendChild(li);
    });

    const total = pedidos.reduce((soma, p) => soma + p.precoTotal, 0);
    document.getElementById("totalPedidos").innerText = "Total: R$" + total.toFixed(2);
}