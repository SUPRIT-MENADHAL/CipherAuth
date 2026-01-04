// // SHA-256 hashing function
// async function hashPassword(password) {
//     const msgBuffer = new TextEncoder().encode(password);
//     const hashBuffer = await crypto.subtle.digest("SHA-256", msgBuffer);
//     const hashArray = Array.from(new Uint8Array(hashBuffer));
//     return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
// }

// // SIGNUP FUNCTION
// async function signup() {
//     const username = document.getElementById("username").value;
//     const password = document.getElementById("password").value;

//     if (!username || !password) {
//         alert("Please fill all fields");
//         return;
//     }

//     if (localStorage.getItem(username)) {
//         alert("User already exists!");
//         return;
//     }

//     const hashed = await hashPassword(password);

//     // Store hashed password
//     localStorage.setItem(username, hashed);

//     alert("Signup successful!");
// }

// // LOGIN FUNCTION
// async function login() {
//     const username = document.getElementById("username").value;
//     const password = document.getElementById("password").value;

//     const storedHash = localStorage.getItem(username);

//     if (!storedHash) {
//         alert("User not found!");
//         return;
//     }

//     const passwordHash = await hashPassword(password);

//     if (passwordHash === storedHash) {
//         alert("Login successful!");
//     } else {
//         alert("Incorrect password!");
//     }
// }
// SHA-256 hashing
// SHA-256 hashing
async function hashPassword(password) {
    const msgBuffer = new TextEncoder().encode(password);
    const hashBuffer = await crypto.subtle.digest("SHA-256", msgBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

// AES KEY (you can change this)
const AES_KEY = "MySuperSecretKey123";

// Encrypt password with AES
function encryptPassword(password) {
    return CryptoJS.AES.encrypt(password, AES_KEY).toString();
}

// Decrypt AES password
function decryptPassword(cipherText) {
    const bytes = CryptoJS.AES.decrypt(cipherText, AES_KEY);
    return bytes.toString(CryptoJS.enc.Utf8);
}

// SIGNUP FUNCTION
async function signup() {
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    if (!user || !pass) {
        alert("Please fill all fields");
        return;
    }

    if (localStorage.getItem(user)) {
        alert("User already exists");
        return;
    }

    const hashed = await hashPassword(pass);
    const encrypted = encryptPassword(pass);

    const data = {
        hash: hashed,
        encrypted: encrypted
    };

    localStorage.setItem(user, JSON.stringify(data));

    alert("Signup successful!");
}

// LOGIN FUNCTION
async function login() {
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    const savedData = localStorage.getItem(user);

    if (!savedData) {
        alert("User not found");
        return;
    }

    const data = JSON.parse(savedData);

    const hashed = await hashPassword(pass);

    if (hashed === data.hash) {
        alert("Login Successful!");

        // Save logged user for dashboard
        localStorage.setItem("loggedUser", user);

        // Redirect to dashboard
        window.location.href = "dashboard.html";

    } else {
        alert("Incorrect Password!");
    }
}

