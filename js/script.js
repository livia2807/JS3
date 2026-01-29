function calcularCursos(){
const matematica = document.getElementById("matematica").value;
const natureza =document.getElementById("natureza").value;
const humanas = document.getElementById("humanas").value;
const linguagens =document.getElementById("linguagens").value;
const redacao = document.getElementById("redacao").value;
let media = (parseInt(matematica) + parseInt(natureza) + parseInt(humanas) + parseInt(humanas) + parseInt(linguagens) + parseInt(redacao))/5;

if (media >= 750){
    alert("Você passou em medicina, eng. aeronáutica, direito");
}
else if (media >= 600 && media <= 750){
    alert("Você passou em eng. civil, administração, psicologia");
}
else if (media >= 450 && media < 600){
    alert("Você passou em Pedagogia, letras e ciências sociais");
}
else if (media < 450){
    alert("Infelizmente sua nota é mais baixa que a nota de corte");
}
else{
    alert("Essa nota não existe");
}

}
