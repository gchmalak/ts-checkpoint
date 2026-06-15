# TypeScript – Vehicle Interface & Car Class

A TypeScript exercise demonstrating **interfaces**, **classes**, and **type annotations**.

---

## 📁 Project Structure

```
project/
├── index.ts       # TypeScript source
├── index.js       # Compiled JavaScript output
└── README.md
```

---

## 📌 Concepts Covered

- Defining an **interface** with typed properties and a method signature
- Implementing an interface with a **class**
- Using a **constructor** to initialize class properties
- **Compiling** TypeScript to JavaScript with `tsc`

---

## 🧩 Interface – `Vehicle`

```typescript
interface Vehicle {
  make: string;
  model: string;
  year: number;
  start(): void;
}
```

The `Vehicle` interface defines the **shape** that any implementing class must follow:

| Property | Type     | Description                    |
|----------|----------|--------------------------------|
| `make`   | `string` | The manufacturer of the vehicle |
| `model`  | `string` | The model name                 |
| `year`   | `number` | The production year            |
| `start`  | `void`   | Method that starts the engine  |

---

## 🚗 Class – `Car`

```typescript
class Car implements Vehicle {
  make: string;
  model: string;
  year: number;

  constructor(make: string, model: string, year: number) {
    this.make = make;
    this.model = model;
    this.year = year;
  }

  start(): void {
    console.log("Car engine started");
  }
}
```

The `Car` class **implements** the `Vehicle` interface:
- Properties are declared at the top of the class
- The **constructor** initializes them via `this`
- The `start()` method provides the concrete implementation

---

## ▶️ Usage

```typescript
const myCar = new Car("Toyota", "Corolla", 2022);

console.log(myCar.make);   // Toyota
console.log(myCar.model);  // Corolla
console.log(myCar.year);   // 2022

myCar.start();             // Car engine started
```

---

## 🛠️ Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/)
- TypeScript installed globally:

```bash
npm install -g typescript
```

### Compile & Run

```bash
# Compile TypeScript to JavaScript
tsc index.ts

# Run the compiled output
node index.js
```

---

## 💡 Key Takeaways

- An **interface** only defines the *shape* — no implementation logic
- A **class** that `implements` an interface must include all its properties and methods
- TypeScript interfaces are **erased** at compile time — they don't appear in the JavaScript output
- The `void` return type means the function doesn't return a value
