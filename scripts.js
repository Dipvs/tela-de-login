function togglePassword() {
    const passwordInput = document.getElementById("password");
    const toggleBtn = document.querySelector(".toggle-password");
    
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        toggleBtn.innerHTML = "🙈";
    } else {
        passwordInput.type = "password";
        toggleBtn.innerHTML = "👁️";
    }
}

document.getElementById("loginForm").addEventListener("submit", function(event) {
    event.preventDefault();

    // Aceita qualquer login e senha
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    if(user && pass){
        document.getElementById("message").innerText = "Login bem-sucedido!";
        
        // Mostrar o vídeo na própria página
        const videoContainer = document.getElementById("video-container");
        videoContainer.style.display = "block";
        
        // Opcional: rolar suavemente até o vídeo
        setTimeout(() => {
            videoContainer.scrollIntoView({ behavior: 'smooth' });
        }, 500);
        
    } else {
        document.getElementById("message").innerText = "Preencha todos os campos!";
        document.getElementById("message").style.color = "red";
    }
});