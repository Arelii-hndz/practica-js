let countries = ["PR", "SV", "SV", "SV", "PR", "PR", "SV"];
let botonDeHtml = document.getElementById("Btn1");
let resultContainer = document.getElementById("output");


let contador = 0;
let contadorPR = 0;
    
botonDeHtml.onclick = function(){
    resultContainer.innerHTML = "";

while (contador < countries.length){
    if(countries[contador] === "PR"){
        contadorPR++;
    }
    contador++
}
    resultContainer.textContent = "hemos encontrado " +  contadorPR + " puerto riqueños";
}

