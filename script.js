function calculateBill() {
    const unitsInput = document.getElementById("units");
    const result = document.getElementById("result");

    let units = Number(unitsInput.value);
    let bill = 0;

    result.style.opacity = "0";

    setTimeout(() => {

        if (units === "" || isNaN(units)) {
            result.innerHTML = "Please enter units";
        }
        else if (units < 0) {
            result.innerHTML = "Invalid units";
        }
        else if (units <= 100) {
            bill = units * 10;
            result.innerHTML = "Total Bill = Rs. " + bill;
        }
        else if (units <= 300) {
            bill = units * 15;
            result.innerHTML = "Total Bill = Rs. " + bill;
        }
        else if (units <= 500) {
            bill = units * 20;
            result.innerHTML = "Total Bill = Rs. " + bill;
        }
        else {
            bill = units * 25;
            result.innerHTML = "Total Bill = Rs. " + bill;
        }

        result.style.opacity = "1";

    }, 200); // smooth delay
}
