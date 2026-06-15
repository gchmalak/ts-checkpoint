// interface
interface Vehicule {
  make: string;
  model: string;
  year: number;
  start(): void;
}

// class that implements vihecule inteface
class Car implements Vehicule  {
make:string;
model: string;
year: number;
// constructor
constructor(make:string, model:string , year:number) {
    this.make = make;
    this.model = model ;
    this.year = year ;
}
 start(): void {
     console.log("engine started");
 }};
//  display of constructor :
// new myCar object 
 const myCar  = new Car("toyota" ,"corolla" , 2022) ;
 console.log(myCar.make);
 console.log(myCar.model);
 console.log(myCar.year);
//  engine started 
 myCar.start();    


