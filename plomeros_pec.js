const btnmenu = document.getElementById('btnmenu');
const btnpausa = document.getElementById('btnpausa');
// Tuberias
const tuberia1 = document.getElementById('tuberia1');
const tuberia2 = document.getElementById('tuberia2');
const tuberia3 = document.getElementById('tuberia3');
const tuberia4 = document.getElementById('tuberia4');
const tuberia5 = document.getElementById('tuberia5');
const tuberia6 = document.getElementById('tuberia6');

$puntos = 0;
$puntosLimite = 10; // 30
$ganadas = 0;
const puntuacion = document.getElementById('puntos');
const ganadas = document.getElementById('ganadas');
const titulo = document.getElementById('titulo');

btnpausa.style.visibility = "hidden";
tuberia1.style.visibility = "hidden";
tuberia2.style.visibility = "hidden";
tuberia3.style.visibility = "hidden";
tuberia4.style.visibility = "hidden";
tuberia5.style.visibility = "hidden";
tuberia6.style.visibility = "hidden";
puntuacion.style.visibility = "hidden";
ganadas.style.visibility = "hidden";

function generarNumeroAleatorio(){
$numAleatorio = Math.floor(Math.random() * (8 - 0 + 1) + 0);
$numAleatorio2 = Math.floor(Math.random() * (8 - 0 + 1) + 0);

if($numAleatorio === 1 && $numAleatorio2 === 1){
    $rotas[0] = true;
     tuberia1.classList.add("tuberia-rota");
    console.log(`Se ha roto la tuberia numero: ${$numAleatorio}`);
}
else if($numAleatorio === 2 && $numAleatorio2 === 2){
    $rotas[1] = true;
     tuberia2.classList.add("tuberia-rota");
    console.log(`Se ha roto la tuberia numero: ${$numAleatorio}`);
}
else if($numAleatorio === 3 && $numAleatorio2 === 3){
    $rotas[2] = true;
     tuberia3.classList.add("tuberia-rota");
    console.log(`Se ha roto la tuberia numero: ${$numAleatorio}`);
}
else if($numAleatorio === 4 && $numAleatorio2 === 4){
    $rotas[3] = true;
     tuberia4.classList.add("tuberia-rota");
    console.log(`Se ha roto la tuberia numero: ${$numAleatorio}`);
}
else if($numAleatorio === 5 && $numAleatorio2 === 5){
    $rotas[4] = true;
     tuberia5.classList.add("tuberia-rota");
    console.log(`Se ha roto la tuberia numero: ${$numAleatorio}`);
}
else if($numAleatorio === 6 && $numAleatorio2 === 6){
    $rotas[5] = true;
     tuberia6.classList.add("tuberia-rota");
    console.log(`Se ha roto la tuberia numero: ${$numAleatorio}`);
}

} // function generarNumeroAleatorio()

$intervalo = null;
$rotas = [false,false,false,false,false,false];

btnmenu.addEventListener("click", () => {
$intervalo = setInterval(generarNumeroAleatorio,400);
setInterval(detectarGanadas,500);
if($ganadas === 4){
    setInterval(detectarGanadas,300);
}
btnpausa.style.visibility = "visible";
puntuacion.style.visibility = "visible";
ganadas.style.visibility = "visible";
titulo.style.visibility = "hidden";
btnmenu.disabled = true;
btnpausa.disabled = false;

tuberia1.style.visibility = "visible";
tuberia2.style.visibility = "visible";
tuberia3.style.visibility = "visible";
tuberia4.style.visibility = "visible";
tuberia5.style.visibility = "visible";
tuberia6.style.visibility = "visible";

tuberia1.disabled = false;
tuberia2.disabled = false;
tuberia3.disabled = false;
tuberia4.disabled = false;
tuberia5.disabled = false;
tuberia6.disabled = false;

}); // btnmenu.addEventListener

btnpausa.addEventListener("click", () => {
$intervalo = clearInterval($intervalo);
clearInterval(detectarGanadas);
console.log("Numeros detenidos");
btnmenu.innerText = "Seguir Jugando";
btnmenu.disabled = false;
btnpausa.disabled = true;

tuberia1.disabled = true;
tuberia2.disabled = true;
tuberia3.disabled = true;
tuberia4.disabled = true;
tuberia5.disabled = true;
tuberia6.disabled = true;

}); // btnpausa.addEventListener

tuberia1.addEventListener("click", () => {
if($rotas[0] === true){
    $rotas[0] = false;
      tuberia1.classList.remove("tuberia-rota");
        $puntos = $puntos + 5;
        puntuacion.innerText = "Puntuación: " + $puntos + "/" +$puntosLimite;
    }
    console.log("Cantidad de puntos: "+$puntos);
    console.log($rotas[0]);
});

tuberia2.addEventListener("click", () => {
if($rotas[1] === true){
    $rotas[1] = false;
      tuberia2.classList.remove("tuberia-rota");
        $puntos = $puntos + 5;
        puntuacion.innerText = "Puntuación: " + $puntos + "/" + $puntosLimite;
    }
    console.log("Cantidad de puntos: "+$puntos);
    console.log($rotas[1]);
});

tuberia3.addEventListener("click", () => {
if($rotas[2] === true){
    $rotas[2] = false;
      tuberia3.classList.remove("tuberia-rota");
        $puntos = $puntos + 5;
        puntuacion.innerText = "Puntuación: " + $puntos + "/" +$puntosLimite;
    }
    console.log("Cantidad de puntos: "+$puntos);
    console.log($rotas[2]);
});

tuberia4.addEventListener("click", () => {
if($rotas[3] === true){
    $rotas[3] = false;
      tuberia4.classList.remove("tuberia-rota");
        $puntos = $puntos + 5;
        puntuacion.innerText = "Puntuación: " + $puntos + "/" + $puntosLimite;
    }
    console.log("Cantidad de puntos: "+$puntos);
    console.log($rotas[3]);
});

tuberia5.addEventListener("click", () => {
if($rotas[4] === true){
    $rotas[4] = false;
      tuberia5.classList.remove("tuberia-rota");
        $puntos = $puntos + 5;
        puntuacion.innerText = "Puntuación: " + $puntos + "/" + $puntosLimite;
    }
    console.log("Cantidad de puntos: "+$puntos);
    console.log($rotas[4]);
});

tuberia6.addEventListener("click", () => {
if($rotas[5] === true){
    $rotas[5] = false;
      tuberia6.classList.remove("tuberia-rota");
        $puntos = $puntos + 5;
        puntuacion.innerText = "Puntuación: " + $puntos + "/" +$puntosLimite;
    }
    console.log("Cantidad de puntos: "+$puntos + "/" + $puntosLimite);
    console.log($rotas[5]);
});

const detectarPerder = setInterval(() => {
    if($rotas[0] === true && $rotas[1] === true && $rotas[2] === true && $rotas[3] === true && $rotas[4] === true && $rotas[5] === true){
        alert("No has logrado reparar las tuberias!!");
        $confirmar = confirm("Quieres volver a jugar?");
    if($confirmar === true){
        location.reload();
        detectarPerder = clearInterval(detectarPerder);
    }
    else if ($confirmar === false){
        alert("No has logrado ahorrar el agua :(");
        location.reload();
        detectarPerder = clearInterval(detectarPerder);
    }
    }
}, 500); // const detectarPerder

function detectarGanadas(){
    if($puntos === $puntosLimite){
    $ganadas++;
    $puntos = 0;
    $puntosLimite = $puntosLimite + 10;
    ganadas.innerText = `Ronda ${$ganadas + 1}/10`;
    puntuacion.innerText = "Puntuación: " + $puntos + "/" +$puntosLimite;
    alert(`Has ganado la ronda: ${$ganadas}`);

    if($ganadas === 4){
        alert("La velocidad va a aumentar!!!");
        clearInterval($intervalo);
$intervalo = setInterval(generarNumeroAleatorio,300);
console.log("Se ha vuelto mas rapido");
}

    if($ganadas === 10){
        alert("¡Felicidades, has terminado el juego!");
        alert("Has ahorrado un total de 480 litros por tuberia reparada");
        $confirmar = confirm("Quieres volver a jugar");
        if($confirmar === true){
            location.reload();
        }
        else{
            location.reload();
        }
    }
    }
} // function detectarGanadas


