// 1) Quali sono i tipi primitivi principali in TypeScript?
// In TS i principali tipi primitivo sono: string, number, boolean, undefined, null. any

// 2) Crea tre variabili tipizzate: una stringa con il tuo nome, un numero con la tua età, e un booleano che indica se stai studiando TypeScript.
let nome: string = "Federico";
let age: number= 30;
let isStudyingTS: boolean = true;

// 3) Tipizza il parametro della seguente funzione:
// const greet = (name) => {  return "Ciao " + name }
const greet = (name: string): string => { return "Ciao " + name }

// 4) Specifica il tipo di ritorno della seguente funzione:
// const sum = (a: number, b: number) => {  return a + b }
const sum = (a: number, b: number): number => { return a + b }

// 5) Crea una funzione che accetti un prezzo e restituisca il prezzo con IVA (22%). Usa i tipi appropriati.
const priceIva = (price: number) : number => { 
    const iva :number = 0.22;
    return price * (1 + iva);
}

// 6) Crea una funzione che concateni due stringhe e restituisca la lunghezza totale.
const concatStrings = (str1: string, str2: string): number => {
    const concatenated: string = str1+str2;
    return concatenated.length;
}

// 7) Cos'è un Type Union e come si scrive?
// Un Type Union va a rappresentare una variabile che può avere più tipi. Si scrive usando il simbolo | tra i tipi. Ad esempio:
type StringOrNumber = string | number;

// 8) Crea una variabile che possa contenere un numero, null o undefined.
let number: number | null | undefined;

// 9) Crea un tipo per rappresentare i giorni della settimana usando union di stringhe letterali.
let weekdays: "lunedi" | "martedi" | "mercoledi" | "giovedi" | "venerdi" | "sabato" | "domenica";

// 10) Tipizza il seguente array di numeri nei due modi possibili:
// const numbers = [1, 2, 3]
const numbers: number[] = [1,2,3];
const numbers2: Array<number> = [1,2,3];

// 11) Crea una tupla per definire un array di 5 elementi, i primi 3 devono essere stringhe e gli ultimi due numeri.
const tuple: [string, string, string, number, number] = ["a", "b", "c", 1, 2];

// 12) Qual è la differenza tra type e interface?
// Un type può rappresentare un alias per un tipo primitivo, un'unione, una tupla o un oggetto, mentre un'interfaccia è specificamente per oggetti.

// 13) Definisci un'interfaccia in TypeScript per un oggetto dotato di proprietà "firstname", "lastname", e "age".
interface Person {
    firstname: string;
    lastname: string;
    age: number;
}

// 14) Crea un'interfaccia per un utente con email obbligatoria e telefono opzionale.
interface User {
    email: string;
    phone?: string;
}

// 15) Crea un array tipizzato di oggetti "Studente" con nome e voto.
interface Student {
    nome: string;
    voto: number;
}
const students: Student[] = [
    { nome: "federico", voto: 90 },
    { nome: "Chiara", voto: 85 }
];

// 16) Crea un'interfaccia base "Veicolo" e estendila per creare "Auto".
interface Veicolo {
    marca: string;
    modello: string;
    anno: number;
}

interface Auto extends Veicolo {
    numeroPorte: number;
}

// 17) Crea un oggetto che implementi l'interfaccia Auto.
const myCar: Auto ={
    marca: "Kia",
    modello: "Picanto",
    anno: 2017,
    numeroPorte: 5
}

// 18) Cosa sono i Generics in TypeScript?
// I generics sono un modo per creare componenti riutilizzabili che funzionino con qualsiasi tipo di variabile. si possono definire funzioni, classi o interfacce utilizzanto la sintassi <T>. T rappresenta un tipo generico che viene specificato al momento dell'utilizzo del componente. 

// 19) È possibile avere più tipi generici in un'interfaccia?
// Sì, è possibile avere più tipi generici in un'interfaccia. Ad esempio:
interface Pair<T, U> {
    first: T;
    second: U;
}

// 20) Crea un'interfaccia generica per una risposta API.   
interface rispostaApi<T> {
    data: T;
    status: number;
    message: string;
}