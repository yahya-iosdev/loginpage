const signupForm = document.getElementById('signup-form');


if (signupForm) {
    const usernameInput = document.getElementById('username');
    const emailInput = document.getElementById('email');

    signupForm.addEventListener('submit', (event) => {
        event.preventDefault(); 

        const username = usernameInput.value;
        const email = emailInput.value;

        document.cookie = `gns_username=${username}; max-age=86400; path=/`;
        document.cookie = `gns_email=${email}; max-age=86400; path=/`;

        alert(`Success! Account created for ${username}.`);
    });
}


const loginForm = document.getElementById('login-form');

// Only run this code IF the login form exists on the current page
if (loginForm) {
    const loginEmailInput = document.getElementById('loginEmail');
    const loginPasswordInput = document.getElementById('loginPassword');

    loginForm.addEventListener('submit', (event) => {
        event.preventDefault(); 

        const enteredEmail = loginEmailInput.value;
        const allCookies = document.cookie;

        if (allCookies.includes(`gns_email=${enteredEmail}`)) {
            alert(`Welcome back! We found your email in the cookies.`);
        } else {
            alert(`We couldn't find an account for ${enteredEmail}. Try signing up!`);
        }
    });
}


const guestLink = document.getElementById('guest-link');

if (guestLink) {
    guestLink.addEventListener('click', (event) => {
        event.preventDefault(); 
        alert("Entering as a guest. You will have limited features.");
    });
}