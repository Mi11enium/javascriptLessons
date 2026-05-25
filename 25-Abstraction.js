
/*
An abstraction is a way of hiding the implementation
details and showing only the functionality to the users
*/

function Employee(name, age, baseSalary){
    this.name = name;
    this.age = age;
    this.baseSalary = baseSalary;
    
    let montlyBonus = 1000;

    let calculateFinalSalary = function(){
        let finalSalary = baseSalary + montlyBonus;
        console.log('Final salary is : '+finalSalary);
    }

    this.getEmpDetails = function(){
        console.log('Name : '+this.name+' | Age : '+this.age);
        calculateFinalSalary();
    }
}


let emp1 = new Employee('John', 21, 2000);
emp1.getEmpDetails();