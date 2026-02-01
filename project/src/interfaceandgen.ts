interface Chai {
    flavor: string,
    price : number,
    milk? : boolean
}

const masala:Chai = {
    flavor: 'masala',
    price : 30
}
interface Shop {
    readonly id : number,
    name : string
}