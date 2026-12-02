const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const username = document
        .getElementById("username")
        .value
        .trim();

    const password = document
        .getElementById("password")
        .value
        .trim();

    if (username === "" || password === "") {

        alert("아이디와 비밀번호를 입력하세요.");
        return;

    }

    if (!/^\d{4}$/.test(password)) {

        alert("비밀번호는 숫자 4자리입니다.");
        return;

    }

    const success = login(username, password);

    if (success) {

        location.replace("main.html");

    } else {

        alert("아이디 또는 비밀번호가 올바르지 않습니다.");

        document.getElementById("password").value = "";
        document.getElementById("password").focus();

    }

});