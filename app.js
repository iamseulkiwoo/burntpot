let isClockedIn = false;

window.onload = function() {
    const hours = new Date().getHours();
    // 저녁 8시 이후 자동 야간 대기 모드 최적화
    if (hours >= 20 || hours < 6) {
        setDarkModeState();
    }
};

function triggerPunch() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit', hour12: false });
    const dateString = (now.getMonth() + 1) + '/' + now.getDate();
    const logArea = document.getElementById("stamp-log");
    const doll = document.getElementById("augie-doll");
    const appContainer = document.getElementById("app");

    // 기계식 스톱모션 타격 프레임 구동
    doll.classList.add("state-punching");
    
    setTimeout(() => {
        doll.classList.remove("state-punching");
        
        if (!isClockedIn) {
            // ☀️ 출근 (기상) 모드 스위칭
            appContainer.className = "light-mode";
            document.getElementById("snd-punch-in").play();
            doll.className = "state-wakeup";

            document.getElementById("detox-message").innerHTML = 
                "오늘 태울 것은 이 냄비 하나로 충분합니다.<br>화면을 닫고 진짜 내 하루를 시작하세요.";
            
            logArea.innerHTML += `<div style="color: #8c4332; font-weight:900; margin-bottom:4px;">☀️ IN  [${dateString}] ${timeString}</div>`;
            isClockedIn = true;

            setTimeout(() => {
                alert("오지 출근 완료! 이제 화면을 완전히 덮으세요.");
            }, 1000);

        } else {
            // 🌙 퇴근 (마감) 모드 스위칭
            appContainer.className = "dark-mode";
            document.getElementById("snd-punch-out").play();
            doll.className = "state-sleeping";

            document.getElementById("detox-message").innerHTML = 
                "오늘 밤의 번아웃 액땜 완료.<br>도파민의 은하수 대신 조용한 밤의 어둠 속으로 퇴근합니다.";
            
            logArea.innerHTML += `<div style="color: #43658c; font-weight:900; margin-bottom:4px;">🌙 OUT [${dateString}] ${timeString}</div>`;
            isClockedIn = false;

            // 3초 후 인위적 하드웨어 블랙아웃 딥 오버레이 트리거
            setTimeout(() => {
                appContainer.style.backgroundColor = "#080707";
                document.getElementById("detox-message").style.color = "#24201d";
                document.getElementById("detox-message").innerText = "액땜 완수. 이제 불을 끕니다.";
                document.getElementById("punch-button").style.display = "none";
                doll.style.opacity = "0.03";
                document.querySelector(".time-card-machine").style.opacity = "0.03";
            }, 3000);
        }
    }, 180); 
}

function setDarkModeState() {
    isClockedIn = true;
    document.getElementById("app").className = "dark-mode";
    document.getElementById("augie-doll").className = "state-sleeping";
    document.getElementById("detox-message").innerHTML = 
        "하루를 매듭지을 시간입니다.<br>침대로 가기 전 퇴근 펀치를 준비하세요.";
}