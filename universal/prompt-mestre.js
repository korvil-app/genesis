// Prompt mestre do genesis: como a fala, o comando do genesis.
// Os prompts ficam dentro de cada prompt mestre e sao so textos salvos,
// que vao ser mandados adiante. Os conectores mestres ficam dentro de
// cada prompt. Os prompts vao para o sok, que transforma em comando e codigo.
(function (global) {
  "use strict";
  function prompt(texto, conectoresMestres) {
    return { texto: texto, conectoresMestres: conectoresMestres || [], destino: "sok" };
  }
  var api = { prompt: prompt };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.KorvilPromptMestre = api;
})(typeof window !== "undefined" ? window : globalThis);
