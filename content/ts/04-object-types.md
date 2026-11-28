---
id: ts-object-types
title: Types for objects
track: ts
order: 4
challenge:
  instructions: Create a const myPet of type Pet, named "Rex" and 3 years old. Then finish describePet so it returns "Rex is 3 years old".
  files:
    script.ts: |
      type Pet = {
        name: string;
        age: number;
      };

      // Create myPet here


      function describePet(pet: Pet): string {
        // return the sentence here
      }

      console.log(describePet(myPet));
  checks:
    - type: no-type-errors
    - type: variable-equals
      name: myPet
      expected: { name: Rex, age: 3 }
      message: "myPet should be { name: \"Rex\", age: 3 }"
    - type: function-returns
      name: describePet
      args: [{ name: Rex, age: 3 }]
      expected: Rex is 3 years old
      message: "Build the sentence with pet.name and pet.age, for example - pet.name + \" is \" + pet.age + \" years old\""
  hints:
    - "Create the object like this - const myPet: Pet = { name: \"Rex\", age: 3 };"
    - Inside describePet, pet.name is the name and pet.age is the age.
  solution:
    script.ts: |
      type Pet = {
        name: string;
        age: number;
      };

      const myPet: Pet = { name: "Rex", age: 3 };

      function describePet(pet: Pet): string {
        return pet.name + " is " + pet.age + " years old";
      }

      console.log(describePet(myPet));
---

# Types for objects

An **object** groups values together, each with a name:

```ts
const book = { title: "Matilda", pages: 240 };
```

With `type` you describe what an object must look like:

```ts
type Book = {
  title: string;
  pages: number;
};

const myBook: Book = { title: "Matilda", pages: 240 };
```

If you forget `pages`, or write `pages: "lots"`, TypeScript shows a type error.
You can use the type for function inputs too: `function show(book: Book)`.
