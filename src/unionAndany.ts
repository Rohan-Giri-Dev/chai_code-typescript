let subs: number | string = '1m'; 

let apiRequestStatus: 'pending' | 'success' | 'error' = 'pending'

let airlineSeat: 'aisle' | 'window' | 'middle' = 'middle'

airlineSeat = 'aisle'

const orders = ['12', '20', '28', '42']

let currentOrder : string | undefined;

for(let order of orders){
    if (order === '28'){
        currentOrder = order
        break
    }

    currentOrder = '11'
}

console.log(currentOrder);


/*
union: we can have our own types or checks
eg: let apiRequestStatus: 'pending' | 'success' | 'error' = 'pending'

any: This dosent specify the data type
- Avoid using any
*/