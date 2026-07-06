function updateDateTime() {
        const now = new Date();

        document.getElementById("datetime").innerHTML =
            now.toLocaleDateString() + " | " +
            now.toLocaleTimeString();
    }

    updateDateTime();
    setInterval(updateDateTime, 1000);