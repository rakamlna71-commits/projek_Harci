document.getElementById("name").addEventListener("input", function() {
    document.getElementById("user-name").textContent = this.value || "Guest";
});

document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let message = document.getElementById("messageBox").value.trim();

    if (!name || !email || !phone || !message) {
        alert("Semua field harus diisi!");
        return;
    }

    document.getElementById("formResult").innerHTML = `
        <h3>Pesan Terkirim:</h3>
        <p><strong>Nama:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Nomor HP:</strong> ${phone}</p>
        <p><strong>Pesan:</strong> ${message}</p>
    `;
    
    this.reset();
    document.getElementById("user-name").textContent = "Guest";
});
