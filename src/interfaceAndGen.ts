interface Chai{
    flavour: string;
    price: number;
    milk : boolean;
}

const masala: Chai = {
    flavour: "Mala",
    price : 30
}

interface Shop{
    readonly id: number;
    name: string;
}

const s: Shop = {id: 1, name: 'Mekur yeager'}

interface DiscountCalculator{
    (price: number): number;
}

// defining method with inteface

interface DiscountCalculate{
    (price : number) : number;
}

const apply50: DiscountCalculate = (p) => p*0.5;

interface TeaMachine{
    start() : void;
    stop() : void;
}

const machine : TeaMachine = {
    start(){
        console.log('Start');
    },
    stop(){
        console.log("stop");
        
    }
}

//index signature

interface ChaiRating {
    [flavour: string] : number
}

const ratings : ChaiRating = {
    masala: 4.5,
    ginger: 4.5,
}

// merging feature . We can use it to difine additional features

interface User {
    name : string;
}
interface User {
    age : number;
}

// here we have deffined two interface with different property
// when we use this interfrace we have to statisfy both the properties

const u: User = {
    name: "Mekur",
    age: 18
}

interface A {a: string}
interface B {b: string}

interface C extends A, B {}