// 1) Quali sono i tipi primitivi principali in TypeScript?
// In TS i principali tipi primitivo sono: string, number, boolean, undefined, null. any
// 2) Crea tre variabili tipizzate: una stringa con il tuo nome, un numero con la tua età, e un booleano che indica se stai studiando TypeScript.
var nome = "Federico";
var age = 30;
var isStudyingTS = true;
// 3) Tipizza il parametro della seguente funzione:
// const greet = (name) => {  return "Ciao " + name }
var greet = function (name) { return "Ciao " + name; };
// 4) Specifica il tipo di ritorno della seguente funzione:
// const sum = (a: number, b: number) => {  return a + b }
var sum = function (a, b) { return a + b; };
// 5) Crea una funzione che accetti un prezzo e restituisca il prezzo con IVA (22%). Usa i tipi appropriati.
var priceIva = function (price) {
    var iva = 0.22;
    return price * (1 + iva);
};
// 6) Crea una funzione che concateni due stringhe e restituisca la lunghezza totale.
var concatStrings = function (str1, str2) {
    var concatenated = str1 + str2;
    return concatenated.length;
};
// 8) Crea una variabile che possa contenere un numero, null o undefined.
var number;
// 9) Crea un tipo per rappresentare i giorni della settimana usando union di stringhe letterali.
var weekdays;
// 10) Tipizza il seguente array di numeri nei due modi possibili:
// const numbers = [1, 2, 3]
var numbers = [1, 2, 3];
var numbers2 = [1, 2, 3];
// 11) Crea una tupla per definire un array di 5 elementi, i primi 3 devono essere stringhe e gli ultimi due numeri.
var tuple = ["a", "b", "c", 1, 2];
var students = [
    { nome: "federico", voto: 90 },
    { nome: "Chiara", voto: 85 }
];
// 17) Crea un oggetto che implementi l'interfaccia Auto.
var myCar = {
    marca: "Kia",
    modello: "Picanto",
    anno: 2017,
    numeroPorte: 5
};
