const expressionResult = `5 + 7 = ${5 + 7}`;
console.log(expressionResult);

const multiLine = `Line one
Line two
Line three`;
console.log(multiLine);

const firstName = "John";
const lastName = "Doe";
console.log(`${firstName} ${lastName}`);

const square = n => n * n;
console.log(square(5));

const objArrow = {
  value: 50,
  test: () => console.log(this.value)
};
objArrow.test();
console.log("Arrow functions do not have their own this; they use the surrounding scope, so this.value is undefined here.");

const objNormal = {
  value: 50,
  test: function () {
    console.log(this.value);
  }
};
objNormal.test();

const product = { name: "Pen", price: 10 };
const productCopy = { ...product };
console.log(productCopy);

const objA = { x: 1 };
const objB = { y: 2 };
const mergedAB = { ...objA, ...objB };
console.log(mergedAB);

const maxValue = (...nums) => Math.max(...nums);
console.log(maxValue(3, 7, 2, 10));

const arr = [10, 20, 30];
const [a, b] = arr;
console.log(a, b);

const laptop = { brand: "Dell", ram: "8GB" };
const { brand } = laptop;
console.log(brand);

const info = {};
console.log(info.user?.details);

for (var i = 0; i < 3; i++) {}
console.log("var i after loop:", i);

for (let j = 0; j < 3; j++) {}
try {
  console.log("let j after loop:", j);
} catch (error) {
  console.log("Accessing j here throws ReferenceError because let is block scoped.");
}

console.log("const is used when a variable should not be reassigned to avoid accidental changes.");

let speed;
const kmph = 70;
speed = kmph > 60 ? "Fast" : "Normal";
console.log(speed);

const age = 17;
console.log(age >= 18 ? "Adult" : "Minor");

const numberCheck = n => (n > 0 ? "Positive" : n === 0 ? "Zero" : "Negative");
console.log(numberCheck(5), numberCheck(0), numberCheck(-3));

const nums = [1, 2, 3];
const numsExtended = [...nums, 4, 5];
console.log(numsExtended);

const arrA = ["x", "y"];
const arrB2 = ["z"];
const combined = [...arrA, ...arrB2];
console.log(combined);

const printNames = (...names) => names;
console.log(printNames("A", "B", "C"));

const user = { id: 101, status: "active" };
const { id: userId, status } = user;
console.log(userId, status);

const id = 101;
const role = "admin";
const userShorthand = { id, role };
console.log(userShorthand);

const nameUser = "Sam";
const scoreUser = 90;
const player = {
  nameUser,
  scoreUser,
  show() {
    console.log(`${nameUser} has score ${scoreUser}`);
  }
};
player.show();

const todayString = new Date().toDateString();
console.log(`Today's date is ${todayString}`);

const nameScore = "Alex";
const scoreVal = 85;
console.log(`Hello ${nameScore}, your score is ${scoreVal}/100`);

const add = (x, y) => x + y;
console.log(add(2, 3));

const isAdult = ageValue => ageValue >= 18;
console.log(isAdult(20));

const double = n => n * 2;
console.log(double(4));

const baseArr = [1, 2, 3];
const clonedArr = [...baseArr];
console.log(clonedArr);

const arrWith100 = [100, ...baseArr];
console.log(arrWith100);

const objOne = { name: "Item", price: 50 };
const objTwo = { price: 60, inStock: true };
const mergedObjects = { ...objOne, ...objTwo };
console.log(mergedObjects);

const user3 = {
  name: "Alex",
  address: {
    city: "Bangalore"
  }
};
console.log(user3?.address?.city);
console.log(user3?.job?.title);

const order = { id: 1 };
console.log(order.customer?.address?.city);
