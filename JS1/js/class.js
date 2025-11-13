class Car {
    static description = "Клас який описує певну марку автомобіля"
    
    static logInfo(carObj) {
        console.log(carObj);
        
    }


    constructor({ brand, model, price } = {}) {
            this._brand = brand;
            this._model = model;
            this._price = price;
    }

    // getBrand() {
    //     return this.brand
    // }
    getModel() {
        return this.model
    }
    // getPrice() {
    //     return this.price
    // }

    // геттер
    get brand() {
        return this._brand;
    }
    get price() {
        return this._price
    }
    get model() {
        return this._model  
    }

    //сеттери
    set brand(newBrand) {
        this._brand = newBrand;
    }

    set model(newModel) {
        this._model = newModel
    }
}


const toyotaCar = new Car({ brand: "Toyota", model: "Camry", price: 35000 })
console.log(toyotaCar);
console.log(toyotaCar.brand);
// console.log(toyotaCar.getPrice());

toyotaCar.brand = "Audi"
console.log(toyotaCar.brand);

toyotaCar.model = "Q7"
console.log(toyotaCar.model);



// const mersedesCar = new Car({ brand: "Mersedes", model: "ML", price: 45000})
// console.log(mersedesCar);


class ElectricCar extends Car {
    constructor({ brand, model, price, powerCapacity } = {}) {
        super(brand, model, price);
        // this.brand = brand
        // this.model = model
        // this.price = price
        this.powerCapacity = powerCapacity
  }
}


const vwId6 = new ElectricCar({
  brand: "VW",
  model: "ID6",
    price: 30000,
  powerCapacity: "84kWt"
});
console.log(vwId6);
