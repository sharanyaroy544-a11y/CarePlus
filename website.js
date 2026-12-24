const form = document.getElementById("appointmentForm");

form.addEventListener("submit", async function(event) {

    event.preventDefault();

    const appointment = {
        name: document.getElementById("name").value,
        phone: document.getElementById("phone").value,
        doctor: document.getElementById("doctor").value,
        date: document.getElementById("date").value,
        time: document.getElementById("time").value
    };

    try {
        const response = await fetch(
            "http://localhost:5000/appointments",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(appointment)
            }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message);
        }

        document.getElementById("message").innerText =
            result.message + " Booking ID: " + result.appointmentId;

        form.reset();

    } catch (error) {
        document.getElementById("message").innerText =
            error.message || "Server connection failed!";
    }
});