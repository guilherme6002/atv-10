function cadastrar(){

let nome =
document.getElementById("nome").value;

let email =
document.getElementById("email").value;

let idade =
document.getElementById("idade").value;

let plano =
document.getElementById("plano").value;

let resultado =
document.getElementById("resultado");

resultado.className = "resultado";


if(
nome === "" ||
email === "" ||
idade === "" ||
plano === ""
){

resultado.innerHTML =
"Preencha todos os campos.";

resultado.classList.add("erro");

return;

}
if(Number(idade) < 18){

resultado.innerHTML =
"Usuários menores de idade não podem criar conta.";

resultado.classList.add("erro");

return;

}



resultado.innerHTML =
`===== RESUMO DO CADASTRO =====

Nome: ${nome}
Email: ${email}
Idade: ${idade} anos
Plano: ${plano}

Cadastro realizado com sucesso.`;

resultado.classList.add("sucesso");

}


function limpar(){

document.getElementById("nome").value="";
document.getElementById("email").value="";
document.getElementById("idade").value="";
document.getElementById("plano").value="";

let resultado =
document.getElementById("resultado");

resultado.className="resultado";

resultado.innerHTML =
"Preencha os dados para iniciar.";

}