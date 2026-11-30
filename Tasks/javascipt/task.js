// palindrome
function palindrome(s1){
    let rev="";
    for(let i=s1.length-1;i>=0;i--){
        rev+=s1.charAt(i);
    }
    console.log(rev)
    if(s1.includes(rev)){
        console.log(" is a plaindrome")
    }
    else{
        // let temp=s+rev;
        for(let i=0;i<rev.length;i++){
            let t=s1+rev.slice(i);
            let rev1="";
            for(let j=t.length;j>=0;j--){
                rev1+=t.charAt(j);
            }
            if(t===rev1){
                console.log(t," plain")
                
            }
        }
    }
}
palindrome("mad")

// 3d-array
let s=[
    [[20,40,60],[30,25,65]],
       [[10,20,30],[46,65,75]]
];

for(let i=0;i<s.length;i++){
    for(let j=0;j<s[i].length;j++){
        for(let k=0;k<s[i][j].length;k++){
            if(s[i][j][k]!=20){
                console.log(20);
            }
            else{
                console.log(s[i][j][k]);
            }
        }
    }
}

// using 3d-array in student managment system
let student=[
    [[1,75,85,165]],
    [[2,89,90,179]]
];

// display the mark
for(let i=0;i<student.length;i++){
    let r="";
    for(let j=0;j<student[i].length;j++){
        for(let k=0;k<student[i][j].length;k++){
            r+=student[i][j][k]+" ";
        }
    }
    console.log(r);
}

// find() in array in method
let n1=[10,20,30,40,"66"]
console.log(n1.find(n3=> (n3==="66")))

// using array method or ways
// let n=[10,20,30,40,50,60]
// if(n.some((nums)=>nums>30)){
//     n.forEach((num,i)=>{
//         console.log(num,i)
//     });
// }

let nber = [10,20,30,40,50,60];

if (nber.some((num) => num > 30)) {
    number.forEach((num, i) => {
        console.log(num, i);
    });
}