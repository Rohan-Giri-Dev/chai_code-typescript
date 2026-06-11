const chaiFlavours: string[] = ["Masala", "Adrak"]
const chaiPrice: number[] = [10,20]

const rating: Array<number> = [1,2,3,4,5]

type Chai = {
    name: string;
    price: number;
}

const menue: Chai[] = [
    {name: "masala", price: 15},
    {name: "Adrak", price: 25},
]

// this can only be read and cant be manipulated
const cities: readonly string[] = ["Delhi", "Jaipur"];

//2d array
const table: number[][] = [
    [1,2,3],
    [4,5,6]
]

// this is tuple
let chaiTuple: [string, number];
chaiTuple = ["Masala", 20]

let userInfo: [string, number , boolean?]
userInfo = [
    "Mekur",
    100,
    true
]

const location : readonly [number, number] = [28.66, 32.22]

//named tuple
const chaiItems: [name: string, price: number] = ["Masala", 25]

//enum
enum CupSize {
    SMALL,
    MEDIUM,
    LARGE
}

const size = CupSize.LARGE;

enum Status {
    PENDING = 100,
    SERVED, // 101 auto defined auto by tpescript
    CANCELED // 102 auto defined  auto by tpescript
}

enum ChaiType{
    MASALA = "masala",
    GINGER = 'ginger'
}

function makeChai(type: ChaiType){
    console.log(`Making ${type}`);
    
}

makeChai(ChaiType.GINGER)

// hetrogenous enum
// this is a bad practice
enum RandomEnum {
    ID = 1,
    NAME = 'chai'
}

const enum Sugar{
    LOW =1,
    MEDUM = 2,
    HIGH = 3,
}

const s = Sugar.HIGH;

let t: [string, number] = ["chai", 10]
// t.push("extra") // this is unexprected behaviour