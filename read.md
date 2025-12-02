১। interface / type এর পার্থক্য:

ক) Interface সহজে extend করা যায়, Type-ও extend করা যায়, কিন্তু intersection (&) দিয়ে।

খ) Interface স্বয়ংক্রিয়ভাবে merge হয়, Type কখনো merge হয় না।

গ) class এর জন্য Interface বেশি ব্যবহৃত হয়।

ঘ) Type জটিল জিনিস handle করতে পারে।


২। keyof TypeScript-এর কাজ:

ক) keyof একটি object-এর key-গুলোকে type হিসেবে ব্যবহার করে।

    এটি বিশেষভাবে কাজে লাগে:

    Object-এর key নামগুলোকে validate করতে।

    Dynamic property access-কে type-safe করতে।

    Generic utilities তৈরি করতে।

    উদাহরণ:

        interface User {
            name: string;
            age: number;
            isAdmin: boolean;
        }

        type UserKeys = keyof User;


৩। ক) any: any TypeScript-এর সবচেয়ে flexible টাইপ। যেকোনো কিছু assign করা যায়, যেকোনো operation করা যায়। 

  খ) unknown: unknown হলো any-এর safer alternative। unknown-এ যেকোনো value assign করতে পারেন, কিন্তু use করার আগে check করতে হবে।

  গ) never: never হলো এমন টাইপ যা কখনও value ধারণ করে না। function কখনো return করে না। function সবসময় error throw করে। impossible state বোঝাতে ব্যবহার হয়।


৪। Enum: Enums (Enumeration) হল TypeScript-এর একটি বিশেষ ফিচার যা named constant values তৈরি করতে ব্যবহৃত হয়। এটি ব্যবহার করলে: 
                ক) বারবার একই string/number লিখতে হয় না। 
                খ) কোড clean এবং understandable হয়।
                গ) ভুল value ব্যবহার হওয়ার সম্ভাবনা কমে।
                ঘ) Autocomplete সুবিধা পাওয়া যায়।
    উদাহরণ:
        ক) Numeric Enum Example:

        enum Role {
            User = 1,
            Admin = 2,
            SuperAdmin = 3
        }
        const current: Role = Role.Admin;

        খ) String Enum Example:

        enum Direction {
            Up = "UP",
            Down = "DOWN",
            Left = "LEFT",
            Right = "RIGHT"
        }
        const dir: Direction = Direction.Left;


৫। ক) Union Type (|): একটি ভেরিয়েবল একাধিক টাইপের যেকোনো একটি হতে পারে।

    উদাহরণ: 

            type Alphabet = "A" | "B" | "C";
            
            function showAlphabet(a: Alphabet) {
                console.log(a);
            }

            showAlphabet("A"); 
            showAlphabet("B");

  
  খ) Intersection Type (&): দুইটি টাইপকে মিশিয়ে একটি নতুন টাইপ তৈরি করা, যেটিতে সবগুলো property থাকতে হবে।

    উদাহরণ: 

        type Name = {
            name: string;
        };

        type Age = {
            age: number;
        };

        type Person = Name & Age;

        const user: Person = {
            name: "Shohag",
            age: 40
        };    


        
