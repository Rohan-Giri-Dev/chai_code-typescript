// Type assertion
// we are forcing that it will of specific type only

let response: unknown = '42'

let numericLength:number = (response as string).length

type Book = {
    name: string
}

let bookString= '{"name: "Who moved my cheese"}'
let bookObject = JSON.parse(bookString) as Book;

console.log(bookObject.name);

const inputElement = document.getElementById("username") as HTMLInputElement

let value: any

value = 'chai'
value = [1,2,3]
value = 2.5
value.toUpperCase()

let newValue: unknown

newValue = 'chai'
newValue = [1,2,3]
newValue = 2.5
// newValue.toUpperCase() this cant be done in unknown

//type guard checking 
if( typeof newValue === 'string'){
    newValue.toUpperCase();
}

try {
    
} catch (error) {
    if(error instanceof Error){
        console.log(error.message);
        
    }

    console.log("Error", error);
    
    
}

const data: unknown = "chai aur code"
const strData: string = data as string

type Role = 'admin' | "user" | "superadmin"

function redirectBasedOnRole(role : Role) : void{
    if(role === 'admin'){
        console.log("Redirection to admin dashboard");
        return
    }

    if(role === 'user'){
        console.log("Redirection to user dashboard");
        return
    }

    role;
}

function neverReturn(): never{
    while(true){}
}