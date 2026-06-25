// // 1. Capturamos TODOS los divs con clase "card" que están adentro de tu sección "cards"
// const todasLasTarjetas = document.querySelectorAll(".cards .card");

// // 2. Armamos un bucle que salte de a 2 en 2.
// // i = 0 (Frente), i = 2 (Frente), i = 4 (Frente)...
// // i + 1 = 1 (Espalda), i + 1 = 3 (Espalda)...
// for (let i = 0; i < todasLasTarjetas.length; i += 2) {
//   // Asignamos quién es el frente y quién es la espalda en cada turno del bucle
//   const frente = todasLasTarjetas[i];
//   const espalda = todasLasTarjetas[i + 1];

//   // Buscamos los botones DENTRO de esos divs usando tus clases (view, view2, view3)
//   const btnVer = frente.querySelector(".view");
//   const btnVolver = espalda.querySelector(".view2");
//   const btnComprar = espalda.querySelector(".view3");

//   // Si el botón de ver existe, le damos la lógica de ocultar el frente y mostrar la espalda
//   if (btnVer && btnVolver) {
//     btnVer.addEventListener("click", () => {
//       frente.style.display = "none";
//       espalda.style.display = "flex";
//     });

//     // Lógica inversa para volver
//     btnVolver.addEventListener("click", () => {
//       espalda.style.display = "none";
//       frente.style.display = "flex";
//     });
//   }

//   // Lógica para el botón de WhatsApp
//   if (btnComprar) {
//     btnComprar.addEventListener("click", () => {
//       window.open(
//         "https://wa.me/5492234551361?text=Hola%2C%20sigue%20disponible%3F",
//         "_blank",
//       );
//     });
//   }
// }
// EL DE ABAJO ES MI CODIGO

// const viewMore = document.querySelector(".view");
// const atras = document.getElementById("espalda");
// const ocultar = document.getElementById("esconder");
// const btnVolver = document.getElementById("btn-volver");
// const btnComprar = document.getElementById("btn-comprar");

// // viewMore.addEventListener("click", () => {
// //   ocultar.style.display = "none";
// //   atras.style.display = "flex";
// // });

// // btnVolver.addEventListener("click", () => {
// //   atras.style.display = "none";
// //   ocultar.style.display = "flex";
// // });

// btnComprar.addEventListener("click", () => {
//   window.open(
//     "https://wa.me/5492234551361?text=Hola%2C%20sigue%20disponible%3F",
//   );
// });
// // viewMore.addEventListener("click", () => {
// //   ocultarUno.style.display = "none";
// //   atras.style.display = "flex";
// // });

// // btnVolver.addEventListener("click", () => {
// //   atras.style.display = "none";
// //   ocultarUno.style.display = "flex";
// // });

// function reemplazar(a, b) {
//   a.style.display = "none";
//   b.style.display = "flex";
// }
// viewMore.addEventListener("click", () => {
//   reemplazar(ocultar, atras);
// });
// btnVolver.addEventListener("click", () => {
//   reemplazar(atras, ocultar);
// });

// 1. Capturamos TODAS las tarjetas
const todasLasTarjetas = document.querySelectorAll(".cards .card");

// ESTE ES EL DETECTOR DE MENTIRAS:
// Tenés 9 celulares, cada uno con frente y espalda. El total OBLIGATORIO es 18.
console.log("Cantidad total de tarjetas detectadas:", todasLasTarjetas.length);

for (let i = 0; i < todasLasTarjetas.length; i += 2) {
  const frente = todasLasTarjetas[i];
  const espalda = todasLasTarjetas[i + 1];

  // Si a algún frente le falta su espalda, esto te avisa y evita que el código explote
  if (!frente || !espalda) {
    console.error(`¡ERROR! La tarjeta en el índice ${i} no tiene pareja.`);
    continue;
  }

  const btnVer = frente.querySelector(".view");
  const btnVolver = espalda.querySelector(".view2");
  const btnComprar = espalda.querySelector(".view3");

  if (btnVer && btnVolver) {
    btnVer.addEventListener("click", () => {
      frente.style.display = "none";
      espalda.style.display = "flex";
    });

    btnVolver.addEventListener("click", () => {
      espalda.style.display = "none";
      frente.style.display = "flex";
    });
  } else {
    console.warn(`A la tarjeta ${i} le falta un botón adentro del HTML.`);
  }

  if (btnComprar) {
    btnComprar.addEventListener("click", () => {
      window.open(
        "https://wa.me/5492234551361?text=Hola%2C%20sigue%20disponible%3F",
        "_blank",
      );
    });
  }
}
