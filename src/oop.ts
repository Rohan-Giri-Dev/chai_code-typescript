// class Chai{
//     flavour: string;
//     price: number;

//     constructor(flavour: string, price: number){
//         this.flavour = flavour
//         this.price = price
//     }
// }

// const masalaChai = new Chai("Masala", 20)
// masalaChai.flavour = "Masala"
// masalaChai.price = 20

// Access modifiers
class Chai{
    public flavour : string = "Masala"
    private secretIngredients = "cardamom"

    reveal(){
        return this.secretIngredients // ok
    }

    protected shopName : string = "Chai corner"
}

class Wallet{
    #balnace = 100 //private

    getBalance(){
        return this.#balnace;
    }
}

const w = new Wallet()
w.getBalance()

class Cup{
    readonly capacity: number = 250

    constructor(capacity: number){
        this.capacity = capacity
    }
}

class ModernChai{
    private _sugar = 2

    get sugar(){
        return this._sugar
    }

    set sugar(value: number){
        if(value > 5) throw new Error("Too sweet")
        
        this._sugar = value
    }
}

const c = new ModernChai()
c.sugar = 3;

abstract class Drink{
    abstract make(): void;
}

class MyChai extends Drink{
    make(){
        console.log(`Making chai`);
        
    }
}