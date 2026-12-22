// Konector universal do genesis: so o universal e do genesis.
// Usa a funcao ja criada e ja melhorando, o konector, com prompt universal
// e comando universal. No genesis e so textos salvos, leves, no repositorio
// e tambem no local; se der problema, manda seguir o fluxo e recria tudo
// ate o final atual, como uma mensagem. No universal entram os textos
// mestres de tudo. Cria todas as coisas seguindo o fluxo, passa para o sok.
(function (global) {
  "use strict";
  var camadas = ["konector universal (genesis)","conectores mestres (sok cria, um por IA)",
    "conexoes mestres","conexoes","pontes mestres","pontes","ancoras mestres","ancoras","ligacoes infinitas"];
  var mestres = ["conectores mestres","prompt mestre","comando mestre","pontes mestres",
    "conexoes mestres","ancoras mestres","combinacoes mestres","biblioteca mestre","api-ia mestre"];
  // Padrao mestre para cada coisa da criacao inicial, ate infinitamente:
  // primeiro as coisas mestres, depois as normais, dentro mestre, original.
  function criarTudo() {
    return { fluxo: "genesis cria -> sok sistematiza e vira codigo -> alfa cabeca -> corpo todo",
      camadas: camadas, mestres: mestres, textosSalvosLeves: true };
  }
  var api = { camadas: camadas, mestres: mestres, criarTudo: criarTudo };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.KorvilKonectorUniversal = api;
})(typeof window !== "undefined" ? window : globalThis);
