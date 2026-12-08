let person={
    user:function() {
        console.log("this is a fuction");
    }
};

let c1= Object.create(person)
c1.name="abi";
c1.age=20;
c1.add="msg";
console.log(c1)
c1.user();
