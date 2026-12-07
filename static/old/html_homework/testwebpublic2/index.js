function checkDays() {

    let month = Number(document.getElementById("month").value);
    let year = Number(document.getElementById("year").value);

    let days;

    if (month < 1 || month > 12 || !Number.isInteger(month)) {

        document.getElementById("result").textContent =
            "Vui lòng nhập tháng từ 1 đến 12.";

        return;
    }


    if (year <= 0 || !Number.isInteger(year)) {

        document.getElementById("result").textContent =
            "Vui lòng nhập năm hợp lệ.";

        return;
    }

    if (
        month === 1 ||
        month === 3 ||
        month === 5 ||
        month === 7 ||
        month === 8 ||
        month === 10 ||
        month === 12
    ) {

        days = 31;

    }

    else if (
        month === 4 ||
        month === 6 ||
        month === 9 ||
        month === 11
    ) {

        days = 30;

    }

    else {

        if (
            year % 400 === 0 ||
            (year % 4 === 0 && year % 100 !== 0)
        ) {

            days = 29;

        } else {

            days = 28;

        }

    }

    document.getElementById("result").textContent =
        ` ${month} of ${year} have ${days} day.`;
}