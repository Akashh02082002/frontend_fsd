// star increasing and reverse pyramid
let n=5;
for (let i = 1; i <= n; i++) {
    let pattern = "";
    for (let j = 1; j <= i; j++) {
        pattern += "* ";
    }
    console.log(pattern)
}
for(let i= n-1;i>0;i-- ){
     let pattern="";
    for(let k=1;k<=i;k++){
        pattern+="* ";
    }
    console.log(pattern);
}
// Armstrong number 
let m="371";
let sum=0;
for(let i=0;i<m.length;i++){
    let l=m.length;
    let product=1;
    // console.log(l);
    let t=l;
    while(t>0){
        product=product*parseInt(m.charAt(i));
        // console.log(product);
        t--;
    }
    sum=sum+product;
    // product=1;
}
if(sum==parseInt(m)){
    console.log("Armstrong number");
}
else{
    console.log("Not Armstrong number");
}
// removing the duplicate letters and print remaining letters
let word="aabbcca";
let org="";
for(let i=0;i<word.length;i++){
    if(org.includes(word.charAt(i))){
        continue;
    }
    else{
        org+=word.charAt(i);
    }
}
console.log(org);
