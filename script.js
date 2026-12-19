
const calculateBtn = document.getElementById("calculateBtn");
const clearBtn = document.getElementById("clearBtn");

calculateBtn.addEventListener("click", function () {

    const a = document.getElementById("num1").value;
    const b = document.getElementById("num2").value;
    const c = document.getElementById("num3").value;

    const result = document.getElementById("result");

    if (a.trim() === "" || b.trim() === "" || c.trim() === "") {
        result.textContent = "Please enter all three numbers.";
        return;
    }

    const sum = Number(a) + Number(b) + Number(c);

    result.textContent = "Sum of three numbers = " + sum;
});

clearBtn.addEventListener("click", function () {

    document.getElementById("num1").value = "";
    document.getElementById("num2").value = "";
    document.getElementById("num3").value = "";

    document.getElementById("result").textContent =
        "Your result will appear here.";
});
