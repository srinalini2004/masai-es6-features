const merged = [...arr1, ...arr2];

const sum = (...nums) => nums.reduce((a, c) => a + c, 0);

const {
  name,
  address: { city, pin }
} = user;
