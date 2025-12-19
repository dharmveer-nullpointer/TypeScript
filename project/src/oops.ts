class Chai {
    flavour : string;
    // price : number;

    // constructor(flavour: string, price: number) {
    //     this.flavour = flavour;
    //     this.price = price;
    // }

    constructor(flavour: string) {
        this.flavour = flavour;
        console.log(this)
    }
}

const masalaChai = new Chai("adark")


//acess modifiers

class chai {
    public flavour : string = 'masalachai'

    private screteIngredients = 'cardamon'

    reveal() {
        return this.screteIngredients
    }

   
}

const c = new chai()
 class shop {
    protected shopName = 'chai cornner' 
 }
class Branch extends shop {
    getname() {
        return this.shopName
    }

}