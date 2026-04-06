// ---------------------------------------------------------
// SECURE ENCRYPTED DATABASE
// ---------------------------------------------------------

const encryptedDatabase = {};

// --- DEMO SETUP ---
function setupDemoDatabase() {
    const code = "JJV899171"; 
    
    const rawData = JSON.stringify({ 
        name: "Joshua Joviando", 
        ktp: "3276021710980002", 
        address: "Jl. Pekapuran Gg. Mushola RT 01/03",
        father: "081218624850",
        mother: "082272736147",
        email: "joviandos@gmail.com"
    });
    
    const hashedKey = CryptoJS.SHA256(code).toString();
    const lockedData = CryptoJS.AES.encrypt(rawData, code).toString();
    
    encryptedDatabase[hashedKey] = lockedData;
}
setupDemoDatabase();


// --- MAIN SEARCH LOGIC ---
function searchCode() {
    const code = document.getElementById('codeInput').value.toUpperCase().trim();
    const resultDiv = document.getElementById('result');
    const errorDiv = document.getElementById('errorMessage');
    
    const hashedAttempt = CryptoJS.SHA256(code).toString();

    if (encryptedDatabase[hashedAttempt]) {
        try {
            const lockedData = encryptedDatabase[hashedAttempt];
            
            const bytes = CryptoJS.AES.decrypt(lockedData, code);
            const decryptedString = bytes.toString(CryptoJS.enc.Utf8);
            
            const unlockedData = JSON.parse(decryptedString);

            document.getElementById('resName').innerText = unlockedData.name;
            document.getElementById('resKTP').innerText = unlockedData.ktp;
            document.getElementById('resAddress').innerText = unlockedData.address;
            document.getElementById('resFather').innerText = unlockedData.father;
            document.getElementById('resMother').innerText = unlockedData.mother;
            document.getElementById('resEmail').innerText = unlockedData.email;
            
            resultDiv.style.display = 'block';
            errorDiv.style.display = 'none';
        } catch (error) {
            showError(resultDiv, errorDiv);
        }
    } else {
        showError(resultDiv, errorDiv);
    }
}

function showError(resultDiv, errorDiv) {
    resultDiv.style.display = 'none';
    errorDiv.style.display = 'block';
}

document.getElementById("codeInput").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        searchCode();
    }
});