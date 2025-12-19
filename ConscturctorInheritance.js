document.title = "ConscturctorHerintance";


function Employee (FirstName){
    this.FirstName = FirstName;
    this.SayHello = function (name){
        console.info (`Hello ${name}, My Name Is ${this.FirstName}`)
    }
}

function Manager (FirstName, LastName) {
    this.LastName = LastName;
    Employee.call(this, FirstName);
}

const Eko = new Employee ("EkoPatriot");
Eko.SayHello("viktor")

const Viktor =  new Manager ("Viktor", "Ladusing");

console.log(Viktor)
