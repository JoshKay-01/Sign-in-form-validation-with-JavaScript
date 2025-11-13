const clearUser = document.getElementById('uname');
function clrUsername(){
        if(clearUser.value === 'Enter Username'){
                clearUser.value = "";     
        }else{
                clearUser.value = value;
        }  
}

const clearEmail = document.getElementById('email');
function clrEmail(){
        if(clearEmail.value === 'Enter Email'){
                clearEmail.value = "";     
        }else{
                clearEmail.value = value;
        } 
}

function showPassword() {
        let passwordCheck = document.getElementById('password');
        if(passwordCheck.type==='password'){
                passwordCheck.type = "text";
        }else {
                passwordCheck.type  = "password";
        }
}


function confirmPassword() {
        let passwordField2 = document.getElementById('passwordField');
        
        if(passwordField2.type==='password'){
                passwordField2.type = "text";
        }else {
                passwordField2.type  = "password";
        }
}

const validation = document.querySelector('.btn');
let passwordField2 = document.getElementById('passwordField');
let passwordCheck = document.getElementById('password');
const msg= document.querySelector('.msg');

validation.addEventListener('click', function(event) {
        
        if(passwordCheck.value != passwordField2.value){
                msg.innerHTML = 'Password Mismatch!';
                msg.classList.add('error');

                setInterval(()=>{msg.remove()}, 5000);
                event.preventDefault();
        }else{
                msg.innerHTML = 'Password Match!';
                msg.classList.add('error');// to add a class to the property
                event.preventDefault();// to deactivate a target element
        }
})

