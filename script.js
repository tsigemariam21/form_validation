const form = document.querySelector("form");
const userName = document.getElementById("userName");
const idNumber = document.getElementById("idNumber");
const button = document.getElementById("submitBtn");
const userNameError = document.getElementById("userNameError");
const idError = document.getElementById("idError");
const successEl = document.getElementById("success");
button.addEventListener("click", function (e){
const idPattern = /^[B][D][U][0-9]{7}$/;
const namePattern = /^[A-Z][a-z]*$/;
     e.preventDefault();
    if(userName.value == ""){
        userNameError.style.color = "red";
        userNameError.innerHTML = "Please enter User Name";
        
    }
  else  if(userName.value.length < 3 && userName.value != ""){
 
        userNameError.style.color = "red";
        userNameError.innerHTML = "Name must be at least 3 characters";
    }
   else  if(namePattern.test(userName.value)){
      userNameError.style.display = "none";
        return true;
    }
    else {
        userNameError.style.color = "red";
        userNameError.innerHTML = "Invalid  User Name";
    }
    if(idNumber.value == ""){
        idError.style.color = "red";
        idError.innerHTML = "Please enter Id Number";
    }
    
    else if(idNumber.value.length < 5 && idNumber.value != ""){
        idError.style.color = "red";
        idError.innerHTML = "Id Number must be at least 7 characters";
    }
    
    else if(idPattern.test(idNumber.value)){
    idError.style.display = "none";
        return true;
    }
    else {
        idError.style.color = "red";
        idError.innerHTML = "Please enter Valid Id Number";  
    }
 
})
