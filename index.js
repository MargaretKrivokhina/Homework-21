// 1. About film
const movie = {
  title: "Inception",
  director: "Christopher Nolan",
  year: 2010,
  details: {
    genre: "Sci-Fi",
    duration: 148,
    rating: 8.8,
  },
};

const { title, director: directorName, year } = movie;
console.log(title);
console.log(directorName);
console.log(year);

const {
  details: { genre, rating },
} = movie;
console.log(genre);
console.log(rating);

const { country = "Unknown" } = movie;
console.log(country);

// 2. arrays+spread
const frontend = ["HTML", "CSS", "JavaScript"];
const backend = ["Node.js", "Express", "MongoDB"];

const frontendCopy = [...frontend];
console.log(frontendCopy);

const fullStack = [...frontend, ...backend];
console.log(fullStack);

const fullStackMore = ["Git", ...frontend, ...backend, "Docker"];
console.log(fullStackMore);

frontend.push(...backend);
console.log(frontend);

// 3. Rest

const order = {
  id: 105,
  customer: "Olha",
  product: "Laptop",
  price: 1200,
  discount: 100,
  status: "completed",
  delivery: "Nova Poshta",
};

const { id, customer, product, ...additionalInfo } = order;
console.log(id);
console.log(customer);
console.log(product);
console.log(additionalInfo);

function calculateTotal(...args) {
  let sum = 0;
  for (let num of args) {
    sum += num;
  }
  return sum;
}

console.log(calculateTotal(2, 10, 25));
console.log(calculateTotal(33));
console.log(calculateTotal(0, 15, 444, 55, -100, 1100));

// 4. Arrow functions

const calculateDiscount = (price, discount) => {
  return (price * (100 - discount)) / 100;
};

const getInitials = (firstName, lastName) => {
  return `${firstName[0]}.${lastName[0]}.`;
};

const createUser = (name, age, city) => ({ name, age, city });

console.log(calculateDiscount(100, 5));
console.log(calculateDiscount(450, 25));

console.log(getInitials("Andriy", "Fokin"));
console.log(getInitials("Olena", "Musiychyk"));

console.log(createUser("Denys", 28, "Kyiv"));
console.log(createUser("Sasha", 5, "London"));

// 5. Callback

function showHotMessage() {
  console.log("It's hot here!");
}
function showColdMessage() {
  console.log("It's cold here!");
}

function checkTemperature(temperature, onHot, onCold) {
  if (temperature >= 25) {
    onHot();
  } else {
    onCold();
  }
}

checkTemperature(30, showHotMessage, showColdMessage);
checkTemperature(-5, showHotMessage, showColdMessage);
checkTemperature(25, showHotMessage, showColdMessage);

checkTemperature(
  30,
  () => {
    console.log("It`s hot here!");
  },
  () => {
    console.log("It`s cold here!");
  },
);

checkTemperature(
  15,
  () => {
    console.log("It`s hot here!");
  },
  () => {
    console.log("It`s cold here!");
  },
);
