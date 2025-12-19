document.title = 'ParameterConstructor'
function Person(FirstName, LastName){
    this.FirstName = FirstName;
    this.LastName = LastName;
    this.SayHello = function(name){
        console.info(`Hello ${name}, My Name Is ${this.FirstName}`);
    }
}

const agun = new Person("Gani", "Inag")
agun.SayHello("Faris")

const Nuga = new Person("Nuga", "Ganu")
Nuga.SayHello("Siraf")

console.log(agun)
console.log(Nuga)