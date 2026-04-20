const myProfile = {
  name: "Oluwadamilola",
  age: 22,
  country: "Nigeria",
  hobby: "Coding"
};

function displayProfile(person) {
  console.log(`${person.name} is ${person.age} years old, lives in ${person.country}, and loves ${person.hobby}.`);
}

displayProfile(myProfile);
