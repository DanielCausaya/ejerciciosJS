function capitalizar(texto) {
  let palabras = texto.split(" ");
  let resultado = "";

  for (let i = 0; i < palabras.length; i++) {
    resultado += palabras[i][0].toUpperCase() + palabras[i].slice(1);

    if (i < palabras.length - 1) {
      resultado += " ";
    }
  }

  return resultado;
}

console.log(capitalizar("hola Daniel")); 
console.log(capitalizar("Daniel es honest")); 
console.log(capitalizar("Daniel"));