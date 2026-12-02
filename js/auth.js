// =========================
// 기본 설정
// =========================

const SESSION_TIME = 6 * 60 * 60 * 1000; // 6시간

// =========================
// 최초 실행 시 관리자 계정 생성
// =========================

function initializeAccounts() {

    if (!localStorage.getItem("accounts")) {

        const accounts = [
            {
                username: "admin",
                password: "1234",
                role: "admin"
            }

        ];

        localStorage.setItem(
            "accounts",
            JSON.stringify(accounts)
        );
    }

}

initializeAccounts();


// =========================
// 계정 불러오기
// =========================

function getAccounts() {

    return JSON.parse(
        localStorage.getItem("accounts")
    ) || [];

}


// =========================
// 계정 저장
// =========================

function saveAccounts(accounts) {

    localStorage.setItem(
        "accounts",
        JSON.stringify(accounts)
    );

}


// =========================
// 로그인 확인
// =========================

function login(username, password) {

    const accounts = getAccounts();

    const user = accounts.find(account =>

        account.username === username &&
        account.password === password

    );

    if (!user) {

        return false;

    }

    localStorage.setItem("loginUser", user.username);
    localStorage.setItem("loginRole", user.role);
    localStorage.setItem("loginTime", Date.now());

    return true;

}


// =========================
// 자동 로그인 확인
// =========================

function isLoggedIn() {

    const loginUser = localStorage.getItem("loginUser");
    const loginTime = Number(localStorage.getItem("loginTime"));

    if (!loginUser || !loginTime) {

        return false;

    }

    if (Date.now() - loginTime > SESSION_TIME) {

        logout();
        return false;

    }

    return true;

}


// =========================
// 로그아웃
// =========================

function logout() {

    localStorage.removeItem("loginUser");
    localStorage.removeItem("loginRole");
    localStorage.removeItem("loginTime");

}


// =========================
// 계정 추가
// =========================

function addAccount(username, password, role = "manager") {

    const accounts = getAccounts();

    if (accounts.some(account => account.username === username)) {

        return false;

    }

    accounts.push({

        username,
        password,
        role

    });

    saveAccounts(accounts);

    return true;

}


// =========================
// 계정 삭제
// =========================

function deleteAccount(username) {

    const accounts = getAccounts();

    const newAccounts = accounts.filter(account =>

        account.username !== username

    );

    saveAccounts(newAccounts);

}


// =========================
// 관리자 확인
// =========================

function isAdmin() {

    return localStorage.getItem("loginRole") === "admin";

}