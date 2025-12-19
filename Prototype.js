document.title= "Prototype"


function Person (FirstName, LastName){
    this.NamaDepan = FirstName;
    this.NamaBelakang = LastName;
    this.SayHello = function(name){
        console.info(`Hello ${name}, My Name Is ${this.NamaDepan} ${this.NamaBelakang}`)
    }
}
    Person.prototype.SayBye = function(){
        console.info("BYE BYE ARIGATO");
    }

    Person.prototype.Run = function(){
        console.info(`${this.FirstName} ${this.LastName} is running`);
    }


    const Orang1 = new Person("Eko", "Patriot");
    const Orang2 = new Person("Viktor", "Ladusing");



    console.log(Orang1)
    console.log(Orang2)


    Orang1.SayBye();
    Orang1.Run()