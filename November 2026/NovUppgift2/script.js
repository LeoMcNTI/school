let label = document.getElementById('passwordStrength');
let password = document.getElementById('inputField');

function checkPasswordStrength() {
    let passwordValue = password.value;
console.log("password value length: " + passwordValue.length);
    if (passwordValue.length > 8 && /\d/.test(passwordValue) && /[^A-Za-z0-9]/.test(passwordValue))
    {
    console.log('Password Strength: Strong');
    label.textContent = 'Password Strength: Strong';
    label.style.color = 'green';
    }
    else if (passwordValue.length > 8 && /\d/.test(passwordValue))
    {
        console.log('Password Strength: Medium');
        label.textContent = 'Password Strength: Medium';
        label.style.color = 'yellow';
    }
    else if (passwordValue.length > 8)
    {
        console.log('Password Strength: Weak');
        label.textContent = 'Password Strength: Weak';
        label.style.color = 'red';
    }
    else
    {
        console.log('Password Strength: N/A');
        label.textContent = 'Password Strength: N/A';
    }
}

function togglePasswordVisibility() {
    let passwordInput = document.getElementById('inputField');
    let passwordVisiblity = document.getElementById('showPassword');

    if (passwordVisiblity.checked) {
        passwordInput.type = 'text';
    } else {
        passwordInput.type = 'password';
    }
}