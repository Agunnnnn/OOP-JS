document.title = 'Method';

function Person() {
    this.FirstName = '';
    this.LastName = '';
    this.SayHallo = function (Name) {
        console.info(`Hello ${Name}, My Name Is ${this.FirstName}`);
  };
}

const agun = new Person()
agun.FirstName = "Joko";
agun.LastName = "Nugar";
agun.SayHallo("Faris")

const budi = new Person()
budi.FirstName = "Guni";
budi.LastName = "Nigu";
budi.SayHallo("agun")

console.log(agun)
console.log(budi)