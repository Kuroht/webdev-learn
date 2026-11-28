---
id: ts-optional-properties
title: Optional properties
track: ts
order: 6
challenge:
  instructions: Make age optional (add a ?). Then make describeProfile return "Ana is 12" when there is an age, and just "Ben" when there isn't.
  files:
    script.ts: |
      type Profile = {
        name: string;
        age: number;
      };

      function describeProfile(profile: Profile): string {
        return profile.name + " is " + profile.age;
      }

      const ana: Profile = { name: "Ana", age: 12 };
      const ben: Profile = { name: "Ben" };

      console.log(describeProfile(ana));
      console.log(describeProfile(ben));
  checks:
    - type: no-type-errors
      message: "Make the age optional - age?: number;"
    - type: function-returns
      name: describeProfile
      args: [{ name: Ana, age: 12 }]
      expected: Ana is 12
    - type: function-returns
      name: describeProfile
      args: [{ name: Ben }]
      expected: Ben
      message: "Without an age, return only the name - if (profile.age === undefined) { return profile.name; }"
  hints:
    - "A ? after the name makes a property optional - age?: number;"
    - An optional property that wasn't given is undefined. Check for that with if.
  solution:
    script.ts: |
      type Profile = {
        name: string;
        age?: number;
      };

      function describeProfile(profile: Profile): string {
        if (profile.age === undefined) {
          return profile.name;
        }
        return profile.name + " is " + profile.age;
      }

      const ana: Profile = { name: "Ana", age: 12 };
      const ben: Profile = { name: "Ben" };

      console.log(describeProfile(ana));
      console.log(describeProfile(ben));
---

# Optional properties

Not every object has every property. Add a `?` to make one **optional**:

```ts
type Contact = {
  name: string;
  phone?: string;   // may be missing
};

const a: Contact = { name: "Ana", phone: "123" };  // OK
const b: Contact = { name: "Ben" };                // OK too
```

When a property is missing, its value is `undefined`. TypeScript reminds you to
check before using it:

```ts
if (contact.phone !== undefined) {
  call(contact.phone);
}
```
