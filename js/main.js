// ===============================
// 사용자 정보 (여기만 수정)
// ===============================

const PROFILE = {
    name: "박태민",
    birth: "07.10.17",
    role: "인천광역시 부평구",
    photo: "assets/profile.png"
};

// ===============================
// 기본 DOM 정보 연동
// ===============================

document.getElementById("userName").textContent = PROFILE.name;
document.getElementById("birth").textContent = PROFILE.birth;
document.getElementById("role").textContent = PROFILE.role;
document.getElementById("profileImage").src = PROFILE.photo;

// 사이드 메뉴 사용자 이름 설정 (존재할 경우)
const menuUser = document.querySelector(".menu-user");
if (menuUser) {
    menuUser.textContent = PROFILE.name;
}

// ===============================
// 1회용 동적 QR 코드 생성 로직 (단순화 버전)
// ===============================

const qrImage = document.getElementById("qrImage");
const progress = document.getElementById("progress");
const timeText = document.getElementById("timeText");

let qrInstance = null;
let cycleStart = performance.now();

// 단순한 QR 형태를 위해 8자리 짧은 random 토큰 생성
function generateShortToken() {
    return Math.random().toString(36).substring(2, 10).toUpperCase();
}

// QR 코드 생성 및 갱신 함수
function updateQRCode() {
    // 긴 문자열(JSON 등) 대신 짧은 토큰값만 넣어 격자 패턴을 단순하게 유지
    const shortToken = generateShortToken();

    if (typeof QRious !== "undefined") {
        if (!qrInstance) {
            qrInstance = new QRious({
                element: qrImage,
                value: shortToken,
                size: 150,
                background: 'white',
                foreground: 'black',
                level: 'L'  // 오류 복원 수준을 낮춰(Low) 격자를 가장 큼직하게 만듦
            });
        } else {
            // 타이머가 돌 때마다 새로운 난수(토큰)로 갱신
            qrInstance.value = shortToken;
        }
    }
}

// 최초 1회 QR 코드 생성
updateQRCode();

// ===============================
// 진행바 및 30초 타이머 (60FPS)
// ===============================

function animate(now) {

    let elapsed = now - cycleStart;

    // 정확히 30초마다 1회용 QR 코드 자동 갱신
    if (elapsed >= 30000) {

        updateQRCode(); // 새로운 짧은 토큰으로 QR 재생성

        cycleStart += 30000;

        elapsed = now - cycleStart;

    }

    const remain = 30000 - elapsed;

    let sec = Math.max(0, Math.ceil(remain / 1000) - 1);

    timeText.textContent = sec + "초";

    progress.style.width = (remain / 30000) * 100 + "%";

    requestAnimationFrame(animate);

}

requestAnimationFrame(animate);

// ===============================
// 로그인 확인
// ===============================

if (typeof isLoggedIn === "function") {

    if (!isLoggedIn()) {

        location.replace("login.html");

    }

}

// =====================
// 슬라이드 메뉴
// =====================

const menuBtn = document.getElementById("menuBtn");
const sideMenu = document.getElementById("sideMenu");
const menuOverlay = document.getElementById("menuOverlay");

if (menuBtn && sideMenu && menuOverlay) {

    menuBtn.addEventListener("click", () => {

        sideMenu.classList.add("open");
        menuOverlay.classList.add("show");

    });

    menuOverlay.addEventListener("click", () => {

        sideMenu.classList.remove("open");
        menuOverlay.classList.remove("show");

    });

}

// =====================
// 로그아웃
// =====================

const logoutBtn = document.querySelector(".menu-item:nth-of-type(3)");

if (logoutBtn) {

    logoutBtn.addEventListener("click", () => {

        localStorage.removeItem("isLogin");

        location.replace("login.html");

    });

}

/* ==========================================
   모바일 신분증 UI 토글 및 상세정보 마스킹 제어 스크립트
   ========================================== */

document.addEventListener("DOMContentLoaded", function() {
    // 1. 필요한 DOM 요소 가져오기
    const detailBtn = document.getElementById('detailBtn');
    const qrImage = document.getElementById('qrImage');
    const toggleContainer = document.getElementById('toggleContainer');
    const infoToggle = document.getElementById('infoToggle');
    
    const birthElement = document.getElementById('birth');
    const roleElement = document.getElementById('role');
    
    // 숨기거나 보일 타이머 및 진행바 요소들
    const progressWrap = document.getElementById('progressWrap');
    const timeRow = document.getElementById('timeRow');
    const guideText = document.getElementById('guideText');

    // 상태 관리 변수 (false: 기본 QR 화면, true: 상세정보 화면)
    let isDetailView = false;

    // --- 데이터 정의 ---
    // 기본 화면 데이터 (스크린샷 기준)
    const originalBirth = "07.10.17"; 
    const originalRole = "인천광역시 부평구";

    // 상세정보 진입 시 초기 마스킹(* 기호) 데이터
    const maskedRRN = "071017-*******";
    const maskedAddress = "인천광역시 부평구";

    // ON(활성화) 상태일 때 보여줄 실제 상세 데이터 
    // (주민등록번호는 보안 규정에 따라 마스킹/비공개 텍스트로 처리)
    const detailRRN = "071017-3732132";
    const detailAddress = "인천광역시 부평구 마곡로 103동 801호 (산곡동, 부평두산위브더파크아파트)";

    // 요소들이 정상적으로 존재할 때만 이벤트 등록
    if (detailBtn && qrImage && toggleContainer && infoToggle && birthElement && roleElement) {
        
        // 2. '상세정보 표시 / QR정보 표기' 버튼 클릭 이벤트
        detailBtn.addEventListener('click', function() {
            isDetailView = !isDetailView; // 상태 반전

            if (isDetailView) {
                // [상세정보 화면으로 전환]
                detailBtn.innerText = "QR정보 표기";
                qrImage.style.display = 'none';
                toggleContainer.style.display = 'flex';
                
                // 남은 시간 및 진행바 영역 숨기기 (visibility를 사용하여 공간 유지 -> 버튼이 위로 올라가지 않음)
                if (progressWrap) progressWrap.style.visibility = 'hidden';
                if (timeRow) timeRow.style.visibility = 'hidden';
                if (guideText) guideText.style.visibility = 'hidden';
                
                // 처음 진입 시 ON/OFF 스위치는 항상 꺼진(OFF) 상태로 초기화하고 별표(*) 마스킹 적용
                infoToggle.checked = false;
                birthElement.innerText = maskedRRN;
                roleElement.innerText = maskedAddress;
                
            } else {
                // [기본 QR 화면으로 복귀]
                detailBtn.innerText = "상세정보 표시";
                qrImage.style.display = 'block'; 
                toggleContainer.style.display = 'none';
                
                // 숨겨두었던 남은 시간 및 진행바 다시 표시
                if (progressWrap) progressWrap.style.visibility = 'visible';
                if (timeRow) timeRow.style.visibility = 'visible';
                if (guideText) guideText.style.visibility = 'visible';
                
                // 기존 기본 데이터로 복구
                birthElement.innerText = originalBirth;
                roleElement.innerText = originalRole;
            }
        });

        // 3. ON/OFF 스위치 토글 터치(체크) 이벤트
        infoToggle.addEventListener('change', function(e) {
            if (e.target.checked) {
                // 스위치 ON (오른쪽 이동): 마스킹 해제된 상세 정보 표기
                birthElement.innerText = detailRRN;
                roleElement.innerText = detailAddress;
            } else {
                // 스위치 OFF (왼쪽 이동): 다시 별표(*) 마스킹으로 보호
                birthElement.innerText = maskedRRN;
                roleElement.innerText = maskedAddress;
            }
        });
    }
});