function subscribeUser(event) {
    event.preventDefault();

    const emailInput = document.getElementById("subscriberEmail");
    const checkbox = document.getElementById("checkbox");
    const email = emailInput.value.trim();
    const isSubscribed = checkbox.checked;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email || !emailRegex.test(email)) {
        showToast({
            text: "Please enter a valid email address.",
            duration: 3000,
            gravity: "top",
            position: "center",
            backgroundColor: "red",
        });
        return;
    }

    if (!isSubscribed) {
        showToast({
            text: "Please agree to subscribe to the newsletter.",
            duration: 3000,
            gravity: "top",
            position: "center",
            backgroundColor: "red",
        });
        return;
    }

    const subscribeUser = {
        email: email,
        subscribed: isSubscribed,
    };

    localStorage.setItem("subscriber", JSON.stringify(subscribeUser));

    showToast({
        text: "Subscription successful! You are subscribed.",
        duration: 3000,
        gravity: "top",
        position: "center",
        backgroundColor: "#28a745",
    });

    emailInput.value = "";
}

function showToast(options) {
    if (typeof Toastify === "function") {
        Toastify(options).showToast();
    } else {
        console.warn("Toastify is unavailable:", options.text);
    }
}

document
    .getElementById("subscribeForm")
    .addEventListener("submit", subscribeUser);