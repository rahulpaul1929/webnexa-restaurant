
const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("customerName").value;
    const date = document.getElementById("bookingDate").value;

    const message = document.getElementById("bookingMessage");

    message.textContent =
        `Thank you ${name}! Your demo reservation request for ${date} has been submitted successfully.`;

    bookingForm.reset();
});
