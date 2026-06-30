function fizzBuzz(n) {
    let result = [];
    for (let i = 1; i <= n; i++) {
        if (i % 3 === 0 && i % 5 === 0) {
            result.push("FizzBuzz");
        }
        else if (i % 3 === 0) {
            result.push("Fizz");
        }
        else if (i % 5 === 0) {
            result.push("Buzz");
        }
        else {
            result.push(i);
        }
    }
    return result.join(", ");
}

console.log("fizzBuzz(15):", fizzBuzz(15));
console.log("fizzBuzz(20):", fizzBuzz(20));


function reverseString(str) {
    return str.split("").reverse().join("");
}

console.log(reverseString("nairobi"));
console.log(reverseString("Github"));

// Checks if a word reads the same forward and backwards
function isPalindrome(str) {
    let lowerCase = str.toLowerCase();
    let reversed = lowerCase.split("").reverse().join("");

    return lowerCase === reversed;
}

console.log(isPalindrome("Racecar"));
console.log(isPalindrome("hello"));

function findLargest(arr) {
    let largest = arr[0];
    for (let i = 1; i < arr.length; i++) {

        if (arr[i] > largest) {
            largest = arr[i];
        }

    }
    return largest;
}

console.log(findLargest([10, 45, 2, 67, 23]));
console.log(findLargest([5, 9, 3, 20, 49]));

function countVowels(str) {
    let count = 0;
    let vowels = "aeiou";
    str = str.toLowerCase();

    for (let i = 0; i < str.length; i++) {
        if (vowels.includes(str[i])) {
            count++;
        }
    }
    return count;
}

console.log(countVowels("JavaScript"));
console.log(countVowels("Stakeholder"));


const machakos = {
  name: "Machakos",
  capital: "Machakos Town",
  population: 437073,
  area: 696, // km²
  borders: ["Nairobi", "Makueni", "Kajiado"]
};

const nyeri = {
  name: "Nyeri",
  capital: "Nyeri Town",
  population: 200000,
  area: 1200, // km²
  borders: ["Kirinyaga", "Murang'a", "Nakuru"]
};

// Displays the county's information in a formatted sentence
function displayCounty(county) {
    return `${county.name} County | Capital: ${county.capital} | Population: ${formatPopulation(county.population)} | Area: ${county.area} km²`;
}

function displayCounty(county) {
    return `${county.name} County | Capital: ${county.capital} | Population: ${formatPopulation(county.population)} | Area: ${county.area} km²`;
}

// Formats a number by adding commas
function formatPopulation(num) {
    return num.toLocaleString();
}

// Returns a sentence showing the counties that border this county
function bordersString(county) {
    let borders = county.borders;
    return `${county.name} borders: ${borders[0]}, ${borders[1]} and ${borders[2]}`;
}

console.log(displayCounty(machakos));
console.log(displayCounty(nyeri));

console.log(bordersString(machakos));
console.log(bordersString(nyeri));

console.log(formatPopulation(437073));
console.log(formatPopulation(200000));


const routes = [
  { name: "Route 11 - Eastleigh", fare: 50, stops: ["CBD", "Pangani", "Eastleigh", "Mathare"] },
  { name: "Route 23 - Langata", fare: 80, stops: ["CBD", "Uhuru Gardens", "Langata", "Karen"] },
  { name: "Route 33 - Rongai", fare: 100, stops: ["CBD", "Langata", "Ongata Rongai", "Rimpa"] },
  { name: "Route 34 - South B", fare: 40, stops: ["CBD", "South B", "South C", "Nairobi West"] },
  { name: "Route 44 - Buruburu", fare: 50, stops: ["CBD", "Jogoo Road", "Hamza", "Buruburu"] },
  { name: "Route 46 - Donholm", fare: 60, stops: ["CBD", "Jogoo Road", "Donholm", "Kayole"] },
  { name: "Route 58 - Kikuyu", fare: 120, stops: ["CBD", "Westlands", "Kinoo", "Kikuyu"] },
  { name: "Route 100 - Githurai", fare: 70, stops: ["CBD", "Thika Road", "Roysambu", "Githurai"] },
  { name: "Route 125 - Thika", fare: 200, stops: ["CBD", "Thika Road", "Ruiru", "Juja", "Thika"] },
  { name: "Route 14 - Westlands", fare: 30, stops: ["CBD", "University Way", "Museum Hill", "Westlands"] }
];

// Find the route with the lowest fare
function cheapestRoute(routes) {

    let cheapest = routes[0];
    for (let i = 1; i < routes.length; i++) {

        if (routes[i].fare < cheapest.fare) {
            cheapest = routes[i];
        }
    }
    return `Cheapest: ${cheapest.name} at KES ${cheapest.fare}`;
}

// Find all routes that pass through a given stop
function routesThroughStop(routes, stop) {

    let matchingRoutes = [];
    for (let i = 0; i < routes.length; i++) {

        if (routes[i].stops.includes(stop)) {
            matchingRoutes.push(routes[i].name);
        }

    }
    return matchingRoutes;
}

// Calculates the total fare for multiple routes
function journeyFare(routes, routeNames) {

    let totalFare = 0;
    for (let i = 0; i < routeNames.length; i++) {

        for (let j = 0; j < routes.length; j++) {

            if (routeNames[i] === routes[j].name) {
                totalFare += routes[j].fare;
            }

        }
    }

    return totalFare;
}


console.log(cheapestRoute(routes));
console.log(routesThroughStop(routes, "CBD"));
console.log(journeyFare(routes, [
    "Route 14 - Westlands",
    "Route 58 - Kikuyu"
]));

console.log(journeyFare(routes, [
    "Route 23 - Langata",
    "Route 34 - South B"
]));

