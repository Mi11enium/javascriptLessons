
class Employee {

    setEmpDetails(name, id, phoneNo) {
        this.name = name;
        this.id = id;
        this.phoneNo = phoneNo;
    }

    getEmpName() {
        return this.name;
    }

    getEmpId() {
        return this.id;
    }

    getEmpPhoneNo() {
        return this.phoneNo;
    }
   
}


let emp1 = new Employee();

emp1.setEmpDetails('John', 1001, 9879090000);
console.log(emp1.getEmpName());
console.log(emp1.getEmpId());
console.log(emp1.getEmpPhoneNo());



class BankAccount {

    #balance;

    constructor(initialBalance) {
        this.#balance = initialBalance;
    }

    Deposit(amount) {
        if (amount > 0) {
            this.#balance += amount;
            console.log(`Баланс пополнен на ${amount}.`);
        }
    }

    getBalance() {
        return this.#balance;
    }

}

const myAccount = new BankAccount();

myAccount.Deposit(500);
console.log(myAccount.getBalance);
