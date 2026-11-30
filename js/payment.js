const paymentModal = document.getElementById("payment-modal");
const payButton = document.getElementById("pay-button");
const successModal = document.getElementById("success-modal");

window.onclick = function (event){
    if(event.target === paymentModal){
        paymentModal.style.display = "none";
    }
}

const paymentForm = document.getElementById("payment-form");

paymentForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const cardNumber = document.getElementById("card-number").value;
    const expirationDate = document.getElementById("expiration-date").value;
    const CVV = document.getElementById("cvv").value;
    const cardNumberError = document.getElementById("card-number-error");

    // card number validation (must have 16 digits);
    const cardNumberRegex = /^[0-9]{16}$/;
    if (!cardNumberRegex.test(cardNumber.replace(/\s+/g, ""))){
        cardNumberError.textContent = "Please enter a valid 16-digits card number.";
        return;
    }

    const expirationDateRegex = /^(0[1-9]|1[0-2])\/\d{2}$/;
    if(!expirationDateRegex.test(expirationDate)){
        alert("Please enter a valid expiration date (MM/YY).");
        return;
    }

    const cvvRegex = /^[0-9]{3}$/;
    if(!cvvRegex.test(CVV)){
        alert("Please enter a valid 3-digits CVV.");
        return;
    }

    showSuccessModal();

    paymentModal.style.display = "none";
});

    // card number value formatting
    const cardNumberInput = document.getElementById("card-number");
    cardNumberInput.addEventListener("input", (event) => {
        let input = event.target.value.replace(/\D/g, "");
        input = input.substring(0,16);

        const formattedCartNumber = input.match(/.{1,4}/g)?.join(" ") || input;
        event.target.value = formattedCartNumber;
    });

    const expirationDateInput = document.getElementById("expiration-date");
    expirationDateInput.addEventListener("input", (event) =>{
        let input = event.target.value.replace(/\D/g, "");
        input = input.substring(0,4);

        const formattedExpirationDate = input.match(/.{1,2}/g)?.join("/") || input;
        event.target.value = formattedExpirationDate;
    });
    
    const CVVInput = document.getElementById("cvv");
    CVVInput.addEventListener("input", (event) =>{
        let input = event.target.value.replace(/\D/g, "");
        input = input.substring(0,3);

        const formattedCVV = input.match(/.{1,3}/g)?.join("") || input;
        event.target.value = formattedCVV;
    });

function showSuccessModal(){
    successModal.style.display = "flex";

    clearCartItems();
    
    setTimeout(function () {
        successModal.style.display ="none"
    }, 3000);
}

function clearCartItems(){
    localStorage.removeItem("cart");

    updateCartBadge();
    renderInvoice();
}
