type ChaiOrder = {
    type: string,
    sugar: number,
    strong: boolean
}

function makeChai(order: ChaiOrder){
    console.log(order);
}

function sserveChai(order: ChaiOrder){
    console.log(order);
}

interface TeaRecipe  {
    water: number;
    milk: number;
}


// class MasalaChai implements TeaRecipe{
//     water= 100;
//     milk= 50;
// }

interface CupSize {
    size :"small" | "large"
}

class Chai implements CupSize{
    size: "small" | "large" = "large"
}

// interface Response  {ok: true} | {ok:false}
// class myRes implements Response {
//     ok: boolean = true;
// }

type TeaType = "masala" | "ginger" | "lemon" // union // this is also called literal types

function orderChai(t: TeaType){
    console.log(t);
}

type BaseChai = {teaLeaves: number}
type Extra = {masala: number}

type MasalaChai = BaseChai & Extra // this is intersection

const cup: MasalaChai = {
    teaLeaves: 2,
    masala: 1
}

type User = {
    username: string;
    bio?: string
}

const u1: User = {
    username: "Mekur"
}

const u2: User = {
    username: "Yukki",
    bio: "Yukki.meow"
}

type Config = {
    readonly appName: string
    version: number
}

const cfg: Config = {
    appName: "Masterji",
    version: 1
}

// cfg.appName = "Chaicode" // this cant be assigned again as we have assigned the value to only read onlu
// imp to always assign the variable first . Then only the other time the value cant be changed