function makeChai(type: string, cups: number){
    console.log(`Making ${cups} cups of ${type}`);
    
}
makeChai('Masala', 2);

function getChaiPrice(): number {
    return 25
}

function makeOrder(order: string){
    if(!order) return null;
    return order
}

function logChai() : void {
    console.log('Chai is ready');
}

function orderChai(type?: string){
    console.log(123);
    
}

function orderChai1(type: string = "Masala"){
    console.log(type);
    
}
