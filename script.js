const vector = [
  'url(img/01.png)', 'url(img/01.png)', 'url(img/02.png)', 'url(img/02.png)',
  'url(img/03.png)', 'url(img/03.png)', 'url(img/04.png)', 'url(img/04.png)',
  'url(img/05.png)', 'url(img/05.png)', 'url(img/06.png)', 'url(img/06.png)',
  'url(img/07.png)', 'url(img/07.png)', 'url(img/08.png)', 'url(img/08.png)',
  'url(img/09.png)', 'url(img/09.png)', 'url(img/10.png)', 'url(img/10.png)',
  'url(img/11.png)', 'url(img/11.png)', 'url(img/12.png)', 'url(img/12.png)'
];

const cartas_pares = [];
const cartas_abiertas = [];

class Juego {
  constructor() {}

  newBoard() {
    let out = "";
    mezclar(vector);
    for (let i = 0; i < vector.length; i++) {
      out += `<div id="caja_${i}"></div>`;
    }
    document.getElementById('memory_board').innerHTML = out;
    for (let i = 0; i < vector.length; i++) {
      document.getElementById(`caja_${i}`).addEventListener('click', this.getClick);
    }
  }

  getClick() {
    let i = parseInt(this.getAttribute('id').substring(5));

    if (cartas_pares.length < 4 && !cartas_abiertas.includes(this.id)) {
      const cartaActual = document.getElementById(`caja_${i}`);
      cartaActual.style.backgroundImage = vector[i];

      if (cartas_pares.length === 0) {
        guardar(this);
      } else if (cartas_pares.length === 2 && cartas_pares[1] !== this.id) {
        guardar(this);
        if (cartas_pares[0] === cartas_pares[2]) {
          cartas_abiertas.push(cartas_pares[1], cartas_pares[3]);
          limpiar();

          if (cartas_abiertas.length === 24) {
            const board = document.getElementById("memory_board");
            document.getElementById("fin").innerHTML = "¡¡Has logrado terminar el juego!! ¡¡Felicitaciones!!";
            board.innerHTML = "";
            board.style.display = "block";
            board.style.width = "95%";
            board.style.maxWidth = "965px";
            board.style.aspectRatio = "965 / 515";
            board.style.backgroundImage = "url('img/fin.png')";
            board.style.backgroundSize = "cover";
            board.style.backgroundPosition = "center";
            document.getElementById("autor").innerHTML = "Desarrollador: icaito-ricode 05/2022";
            document.getElementById("btn-reiniciar").style.display = "block";
          }
        } else {
          setTimeout(volver, 700);
        }
      }
    }
  }
}

const mezclar = (array) => {
  const tmp = () => Math.random() - 0.5;
  return array.sort(tmp);
};

const volver = () => {
  document.getElementById(cartas_pares[1]).style.backgroundImage = "url('img/donde.png')";
  document.getElementById(cartas_pares[3]).style.backgroundImage = "url('img/donde.png')";
  limpiar();
};

const guardar = (carta) => {
  cartas_pares.push(carta.style.backgroundImage, carta.id);
};

const limpiar = () => {
  cartas_pares.length = 0;
};

const juego = new Juego();
juego.newBoard();

const reiniciarJuego = () => {
  const board = document.getElementById("memory_board");
  cartas_pares.length = 0;
  cartas_abiertas.length = 0;

  document.getElementById("fin").innerHTML = "";
  document.getElementById("autor").innerHTML = "";
  document.getElementById("btn-reiniciar").style.display = "none";

  // Restaura el grid original del tablero
  board.removeAttribute("style");
  juego.newBoard();
};

