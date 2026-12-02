let employee={
       empname:"akashh",
       empid:002,
       emprole:"Software developer",
        empsalary:80000,
       emphone:1234567890,
       empadd:"chennai",
}

function display(emp1){
    console.log(emp1)
}
display(employee)

function update(emp2){
    emp2.gmail="akashh@gmail.com"
   console.log(emp2)
}
update(employee)

function deleted(emp3) {
    delete emp3.empadd;
    console.log(emp3)
}
deleted(employee)

function entries(emp4) {
    console.log(Object.entries(emp4))
}
entries(employee)
// console.log(employee)