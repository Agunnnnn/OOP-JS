document.title = "PrototypeInheritance";


function Employee(name){
    this.nama = name;
}

function Manager(name){
    this.nama = name;

}

    Manager.prototype = Object.create(Employee.prototype);

    Manager.prototype.SayHello = function(name){
        console.info(`Hello ${name} My Name Is Manager ${this.nama}`)
    }
    Employee.prototype.SayHello = function(name){
        console.info(`Hello ${name} My Name Is Employee ${this.nama}`)
    }
    
    const orang1 = new Employee("Viktor");
    orang1.SayHello("Eko");
    
    const orang2 = new Manager("Pegasus");
    orang2.SayHello("Aquarius");

    console.info(orang1)
    console.info(orang2)