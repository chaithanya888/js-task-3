function a(name){
    console.log(`Hello ${name}`);
    
}
a("Raju");
a("Prasad");
a("Siddhu");
//---------------------

function b(a,b){
    return a+b;
}

console.log("---Sum---");
console.log(b(2,5));
console.log(b(71,54));
console.log(b(2,8));
//---------------------

function c(a){
    return a*a;
}
console.log("---Square---")
console.log(c(4));
console.log(c(8));
console.log(c(3));
//-----------------------

function d(arr){
   
   let sum=0;
   for(let i=0;i<arr.length;i++){
        sum+=arr[i];
   }
   return sum/arr.length;
   
}
console.log("---Average---");
console.log(d([1,2,3,4]));
console.log(d([9,6,3]));
console.log(d([10,20,30]));
//-------------------------

function e(name){
    var word=name.toLowerCase();
         var vowels="";
    for(let i=0;i<word.length;i++){
        if(word[i]=="a"){
           vowels+="a ";
        }else if(word[i]=="i"){
            vowels+="i ";
        }
        else if(word[i]=="o"){
            vowels+="o ";
        }
        else if(word[i]=="u"){
            vowels+="u ";
        }
        else if(word[i]=="e"){
            vowels+="e ";
        }
    }
    if(vowels==""){
        return ` No Vowels in ${name}`
    }else{
    return `${name} it contains: ${vowels}`;
    }
}
console.log("---Vowels---")
console.log(e("Raju"));
console.log(e("Gym"));
console.log(e("Blue"));

//--------------------

function f(temp,scale){
    scale=scale.toLowerCase();
    if(scale==="c"){
        return (temp-32)*5/9;
    }else if(scale==="f"){
        return(temp*9/5)+32;
    }else{
        return `Invaild Scale Enter "F" or"C"`;
    }
}

console.log("---Temperature---");
console.log(f(55,"F"));
console.log(f(100,"F"));
console.log(f(-8,"c"));
console.log(f(-50,"c"));
