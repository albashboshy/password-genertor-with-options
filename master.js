
if( localStorage.getItem("allPasswords")  == null){
    localStorage.getItem("allPasswords", JSON.stringify([]));
}


let allPasswords = []
function checklength(){
    let inputValue = document.querySelector("#password-length");

    inputValue.addEventListener("input", function(){
       
        if(+ inputValue.value > 32){
           inputValue.value = 32;
    
        }
        if(+ inputValue.value === 0){
         inputValue.value = ""
            
        }
      
    })
   
}

let checkedSpecialChar = document.querySelector(".col-2 input");
let checkedNumber = document.querySelector(".col-1 input"); 

function generatePassword(){
    let passwordLength = document.querySelector("#password-length").value;
    if(passwordLength === ""){
        return
    }
    let password = "";
    let chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if(checkedSpecialChar.checked){
        chars += "!@#$%^&*()_+~`|\\;:?><,./-=";
    }
    if(checkedNumber.checked){
        chars += "0123456789";
    }
    
    let charsLength = chars.length;
    for(let  i = 0; i < passwordLength; i++){
        password += chars.charAt(Math.floor(Math.random() * charsLength));

        
        
    }
    
     if(allPasswords.length ===  10){
        return 
    }
    allPasswords.push(password);
   localStorage.setItem("allPasswords", JSON.stringify(allPasswords));
   
  showPassword()
}



let passwordBox = document.querySelector(".allpassword");
function showPassword(){
    let iterator = 1
   passwordBox.innerHTML = "";
   allPasswords.forEach((password) => {
      passwordBox.innerHTML += `<div class="password"> <span>${iterator ++} </span> <p> ${password} </p> </div>`
   })
}







function deletePassword(){
    localStorage.clear();
  let inputValue = document.querySelector("#password-length");
  inputValue.value = "";
     passwordBox.innerHTML = "";

}










let year = document.querySelector("#year");
let date = new Date();
year.innerHTML = date.getFullYear();