document.addEventListener("DOMContentLoaded", function () {

    const PIN_CORRECTO = "1815";

    const form = document.getElementById("login-form");
    const pinInput = document.getElementById("pin");

    form.addEventListener("submit", function (e) {
        e.preventDefault();
        
        const pinIngresado = pinInput.value.trim();

        if (pinIngresado === PIN_CORRECTO) {
            window.location.href = "inicio.html";
        } else {
            alert("Código incorrecto");
            pinInput.value = "";
        }
    });

});
