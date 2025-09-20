function tocaSom(idElementAudio) {
  document.querySelector(idElementAudio).play();
}

document.querySelectorAll(".tecla");

const listDeTeclas = document.querySelectorAll(".tecla");

let contador = 0;

while (contador < listDeTeclas.length) {
  const tecla = listDeTeclas[contador];
  const instrumento = tecla.classList[1];
  console.log(instrumento);

  const idAudio = `#som_${instrumento}`;
  console.log(idAudio);

  tecla.onclick = function () {
    tocaSom(idAudio);
  }
  contador = contador + 1;
  console.log(contador);
}
