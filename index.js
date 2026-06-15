"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// class that implements vihecule inteface
class Car {
    make;
    model;
    year;
    // constructor
    constructor(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    start() {
        console.log("engine started");
    }
}
;
//  display of constructor :
// new myCar object 
const myCar = new Car("toyota", "corolla", 2022);
console.log(myCar.make);
console.log(myCar.model);
console.log(myCar.year);
//  engine started 
myCar.start();
//# sourceMappingURL=index.js.map