const options = {
    name: "Mike",
    lastName: "Oldfield",
    email: "m@gmail.com"
}

const User = function ({name, lastName, email} = {}) {
    this.name = name
    this.lastName = lastName
    this.email = email
}

User.prototype.changeEmail = function (newEmail) {
    this.email = newEmail
}
console.dir(User);


const mike = new User(options)
console.log(mike);


const anastasya = new User({ name: "Anastasya", lastName: "Dudko", email: "a@gmail.com" });
console.log(anastasya);
anastasya.changeEmail("ad@gmail.com")
console.log(anastasya);


const artem = new User({ name: "Artem", lastName: "Hresko", email: "ag@gmail.com" });
console.log(artem);
artem.changeEmail("artem@gmail.com")
console.log(artem);


artem.location = "England"
console.log(artem);
