const chai = {
    name : "Masala chai",
    price: 20,
    isHot: true,
}

let tea : {
    name: string;
    price: number;
    isHot: boolean;
}

tea = {
    name: 'Ginger Tea',
    price: 25,
    isHot: true,
}

type Tea = {
    name: string;
    price: number;
    ingredients: string[]
}

const adraskChai: Tea  = {
    name: 'Adrak chai',
    price: 25,
    ingredients: ["ginger", "milk", "tea leaves"]
}

type Cup = {
    size: string
}

let smallCup : Cup = {
    size: "200ml"
}

let bigCup = {
    size: "500ml",
    material: "steel"
}

smallCup = bigCup

type Brew = {
    brewTime: number
}
const coffee = {
    brewTime: 5, beans: "Arabica"
}
const chaiBrew: Brew = coffee

type User = {
    username: string;
    password: string;
}

const u1: User = {
    username: "chaiCode",
    password: "12345",
}

type Item = {name: string, quantity: number}
type Address = {street: string, pin: number}

type Order = {
    id: string;
    items: Item[];
    address: Address
}

type Chai = {
    name: string;
    price: number;
    isHot: boolean;
}
// using partial datatypes
// this will take partially form the chai

const updateChai = (updates: Partial<Chai>) => {
    console.log("Updating chai with", updates);
    
}
// optionally used chai
updateChai({price: 25})
updateChai({isHot: false})
updateChai({}) // this is valid syntax but not best to use 

type ChaiOrder = {
    name?: string;
    quantity? : number;
}
// while using required you have to pass all the property
// even tho we have used ? in the property
const placeOrder = (order: Required<ChaiOrder>) => {
    console.log(order);
    
}

placeOrder({
    name: "Masala chai",
    quantity: 3
})

type Chai2 = {
    name: string;
    price: number;
    isHot: boolean;
    ingredients: string[];
}

// we can use pick to select datatypes 

type BasicChaiInfo = Pick<Chai2, "name" | "price">;

const chaiInfo: BasicChaiInfo = {
    name: "Lemon tea",
    price: 30
}

type ChaiNew = {
    name: string;
    price: number;
    isHot: boolean;
    secretIngredients: string;
}

type PublicChai = Omit<Chai, "secretIngredients">