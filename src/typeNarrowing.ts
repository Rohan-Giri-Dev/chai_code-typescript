// eg type narrowring
function getChai(kind: string | number){
    //This is callded union
    if(typeof kind === 'string'){
        return `Making ${kind} chai ..`
    }

    return `Chai order: ${kind}`
}

function serveChai(msg? : string){
    if(msg){
        return `Serving ${msg}`
    }

    return `Serving default masala chai`
}

// exaustive checks
function orderChai(size: "small" | "medium" | "large" | number){
    if(size === "small"){
        return `Small cutting chai`
    }

    if(size === 'medium' || size === 'large'){
        return `make extra chai`
    }

    return `chai order #${size}`
}

class KulhadChai {
    serve(){
        `Serving khulhad chai`
    }
}

class Cutting {
    serve(){
        `Serving cutting chai`
    }
}

function serve(chai: KulhadChai | Cutting){
    if(chai instanceof KulhadChai){
        return chai.serve();
    }

    return chai.serve()
}

//making own types
// user-defined type guard

type ChaiOrder = {
    type: string,
    sugar: number
}

function isChaiOrder(obj: any): obj is ChaiOrder{
    return(
        typeof obj === "object" &&
        obj !== null &&
        typeof obj.type === 'string' &&
        typeof obj.sugar === 'number'
    )
}

function serveOrder(item: ChaiOrder | string){
    if(isChaiOrder(item)){
        return `Serving ${item.type} chai with ${item.sugar} sugar`
    }
    return `Serving custom chai: ${item}`
}

// calling this function

const order1 = serveOrder({
    type: "Masala",
    sugar: 2
})

console.log(order1);


type MasalaChai = {type: "Masala", spiceLevel: number};
type GingerChai = {type: "Ginger", spiceLevel: number};
type ElaichiChai = {type: "Elaichi", spiceLevel: number};

type Chai = MasalaChai | GingerChai | ElaichiChai

function MakeChai(order: Chai){
    switch (order.type) {
        case "Masala":
            return 'Masala chai'
            break;
        case "Ginger":
            return 'Ginger chai'
            break;
        case "Elaichi":
            return 'Elaichi Chai'
            break;
    
        default:
            break;
    }
}

function isStringArray(arr : unknown): arr is string[]{
    return (
        Array.isArray(arr) &&
        arr.every((item) => typeof item === 'string')
    )
}

const value: unknown = ["masala", "ginger", "elaichi"]

if(isStringArray(value)){
    console.log(value[0]?.toUpperCase());
    
}