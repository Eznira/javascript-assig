//   1. Find and Log the number of characters in the username
const username =
  "I am learning to be a frontend developer at Univelcity Academy";
console.log(username.length);

// 2. Convert and log email to all lowercase
const email = "FrontendDeveloper@UNIVELCITY.com";
console.log(email.toLowerCase());

// 3. Log to the console true if the word "easy" exists in the sentence, otherwise false.
const sentence =
  "Learning JavaScript is easy and fun when you put in the extra efforts";
console.log(sentence.includes("easy"));

// 4. Log the string without extra space at the beginning and end
const input = "      I will get better at writing JavaScript codes     ";
console.log(input.trim());

// 5. Log how many items are in the array below
const colors = ["red", "blue", "green", "yellow"];
console.log(colors.length);

// 6. Extract and log the first 4 characters
const word = "Programming";
console.log(word.slice(0, 4));

// 7. Convert the given strings to into an array and log the results
const fruits = "apple,banana,orange";
console.log(fruits.split(","));

// 8. Log to the console true if “mango” exists in the array
const fruitsArray = ["apple", "banana", "orange", "pineapple"];
console.log(fruitsArray.includes("mango"));

// 9. Log the score of the student to the console
const student = { name: "Temidayo", score: 85 };
console.log(student.score);

// Convert it to a number and log the result
const price = "450";
console.log(Number(price));

// Note: You will need to use at least 2 methods chained together for this section
// 11. Clean and check the length. Log the result to the console
const password = "      secure1234          ";
console.log(password.trim().length);

// 12. Log true if the word "javascript" exists
const title = "Welcome To JavaScript Class at Univelcity";
console.log(title.toLowerCase().includes("javascript"));

// 13. Log only the words with more than 3 characters
const animals = ["cats", "elephant", "dog", "giraffe"];
console.log(animals.filter((animal) => animal.length > 3));

// 14. Convert all names to uppercase and log the new array
const names = ["nabil", "jon", "amzat", "joseph", "temidayo"];
console.log(names.map((name) => name.toUpperCase()));

// 15. Find and log the first word longer than 5 characters in the given array
const items = ["pen", "notebook", "eraser", "textbook"];
console.log(items.filter((word) => word.length > 5).at(0));

// 16. Log only the products that contain the letter “o” (case-insensitive)
const products = ["Laptop", "Phone", "Tablet", "Monitor"];
console.log(products.filter((product) => product.toLowerCase().includes("o")));

// 17. Convert the sentence into an array of words all in lowercase, then log it
const sentence2 = "JavaScript is powerful";
console.log(sentence2.toLowerCase().split(" "));

// 18. Remove tags with less than 3 characters and join the remaining ones into a single string separated by commas.
const tags = ["react", "js", "css", "html"];
console.log(tags.filter((tag) => tag.length >= 3));

// 19. Convert all values to numbers and log the new array.
const scores = ["10", "20", "30", "40"];
console.log(scores.map((score) => Number(score)));

// 20. Clean the input and log only the apps that match the search (case-insensitive).
const searchInput = "   APP   ";
const apps = ["Apple", "Google", "AppStore", "Microsoft"];

console.log(
  apps.filter((app) =>
    app.toLowerCase().includes(searchInput.trim().toLowerCase()),
  ),
);
// //More Questions
// 21. Log ages greater than 18
const ages = [12, 18, 25, 14, 30];
console.log(ages.filter((age) => age > 18));

// 22. Find the length of each word in the given array
const words = ["cat", "elephant", "dog"];
console.log(words.map((word) => word.length));

// 23. Destructure firstName and age given in the object below and log them to the console
const user = { firstName: "Amzat", age: 50 };
const { firstName, age } = user;

// 24. Destructure and rename title to productName, then log it to the console
const product = { title: "Laptop", price: 1500 };
const { title: productName } = product;
console.log(productName);

// 25. Destructure the first and second items from the array below and log them to the console
const hue = ["red", "blue", "green", "yellow"];
const [first, second] = hue;

// 26. Destructure name from the given function and log to the console
const printUser = ({ name }) => console.log(name);

// 27. Destructure the nested object and log address1 to the console
const address = {
  street: { address1: "42 Montgomery, Yaba", address2: "Block 102" },
  city: "Lagos",
  country: "Nigeria",
};

const {
  street: { address1 },
} = address;

// 28. Use the spread operator to combine the two arrays into one and log the result
const array1 = [1, 2, 3];
const array2 = [4, 5, 6];

const array3 = [...array1, ...array2];
console.log(array3);

// 29. Copy the object using the spread operator and change the price to 2000, then log the new object
const originalProduct = { title: "Smartphone", price: 1500 };
console.log((originalProduct.price = 2000));

// 30. Copy the array using the spread operator and add two more colors, then log the new array
const originalColors = ["red", "blue"];
console.log(["green", "yellow", ...originalColors]);

// 31. Use the rest operator to create a function that accepts any number of arguments and returns their sum. Log the result of calling the function. Hint: Use the reduce method for the sum
function sum(...numbers) {
  return numbers.reduce((total, num) => total + num, 0);
}

console.log(sum(1, 2, 3, 4, 5));

// 32. Use the rest operator to destructure the first two elements from the array and collect the rest into another array. Log both arrays to the console.
const cars = ["Toyota", "Honda", "Ford", "BMW", "Audi"];

const [car1, car2, ...remainingCars] = cars;

console.log(car1, car2);
console.log(remainingCars);

// Section: Debugging Inbuilt Methods
// 33. What is wrong in the code below? Fix it so that it works as expected.
// "Hello".includes = "H";
console.log("Hello".includes("H"));

// 34. What is wrong in the code below? Fix it so that it works as expected.
const numbers = [1, 2, 3, 4];
// const wrongDoubled = numbers.map(num * 2);
const wrongDoubled = numbers.map((num) => num * 2);
console.log(wrongDoubled);

// 35. What is wrong in the code below? Fix it so that it works as expected. Note 18 must be in the output
const randomAges = [18, 22, 16, 25];
// const wrongAge = randomAges.filter(age > 18);
const wrongAge = randomAges.filter((age) => age > 18);
console.log(wrongAge);

// 36. What is wrong in the code below? Fix it so that it works as expected.
const classNames = "  Nabil,Jon,Radiance  ";
// const wrongCleanNames = classNames.trim.toLowerCase().split(",");
const wrongCleanNames = classNames.trim().toLowerCase().split(",");
console.log(wrongCleanNames);

// 37. What is wrong in the code below? Fix it so that it works as expected.
const person = {
  name: "Amzat",
  personAge: 50,
};
const { name, personAge } = person;

console.log(name, personAge);

// 38. What is wrong in the code below? Fix it so that it works as expected.
// const { wrongName } = ["Temidayo"]
const [wrongName] = ["Temidayo"];
console.log(wrongName);

// 39. What is wrong in the code below? Fix it so that it works as expected.
const oldArr = [2, 4, 6, 8];
// const wrongArr = ...oldArr
const wrongArr = [...oldArr];
console.log(wrongArr);

// 40. What is wrong in the code below? Fix it so that it works as expected.
const lengthyWords = ["cat", "elephant", "giraffe"];
// const wrongLengths = lengthyWords.length();

const wrongLengths = lengthyWords.map((word) => word.length);

console.log(wrongLengths);


