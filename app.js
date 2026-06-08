let isClockedIn = false;

window.onload = function() {
    const hours = new Date().getHours();
    // 저녁 8시부터 새벽 6시 사이 접속 시 마감 대기 모드로 자동 빌드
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

    // 1. 스톱모션 타격 프레임 즉각 작동
    doll.classList.add("state-punching");
    
    setTimeout(() => {
        doll.classList.remove("state-punching");
        
        if (!isClockedIn) {
            // ☀️ 기상 출근 타임라인
            appContainer.className = "light-mode";
            document.getElementById("snd-punch-in").play();
            
            doll.className = "state-wakeup";

            document.getElementById("detox-message").innerHTML = 
                `<span class="brand-title">탄 냄비 출퇴근 기록기</span><br>맑아진 정신으로 온전히 깨어날 시간, 스마트폰 너머의 진짜 내 하루가 시작됩니다.`;
            
            logArea.innerHTML += `<div class="stamp-line" style="color: #b85c48; animation: stamp-blur 0.3s steps(2);">☀️ IN  [${dateString}] ${timeString}</div>`;
            isClockedIn = true;

            setTimeout(() => {
                alert("오지 출근 도장 완료! 이제 화면을 닫고 당신의 고유 궤도로 움직이세요.");
            }, 1200);

        } else {
            // 🌙 마감 퇴근 타임라인
            appContainer.className = "dark-mode";
            document.getElementById("snd-punch-out").play();
            
            doll.className = "state-sleeping";

            document.getElementById("detox-message").innerHTML = 
                `<span class="brand-title">탄 냄비 출퇴근 기록기</span><br>오늘 밤의 번아웃 액땜 완료. 이제 도파민의 은하수 대신 조용한 밤의 어둠 속으로 퇴근합니다.`;
            
            logArea.innerHTML += `<div class="stamp-line" style="color: #567ca8; animation: stamp-blur 0.3s steps(2);">🌙 OUT [${dateString}] ${timeString}</div>`;
            isClockedIn = false;

            // 3초 후 인위적 블랙아웃 스크린 기믹
            setTimeout(() => {
                appContainer.style.backgroundColor = "#000000";
                document.getElementById("detox-message").style.color = "#333";
                document.getElementById("detox-message").innerText = "액땜 완수. 이제 불을 끕니다.";
                document.getElementById("punch-button").style.display = "none";
                doll.style.opacity = "0.05";
                document.querySelector(".time-card-machine").style.opacity = "0.05";
            }, 3000);
        }
    }, 200); // 0.2초간의 기계 딜레이 후 모션 확정
}

function setDarkModeState() {
    isClockedIn = true;
    document.getElementById("app").className = "dark-mode";
    document.getElementById("augie-doll").className = "state-sleeping";
    document.getElementById("detox-message").innerHTML = 
        `<span class="brand-title">탄 냄비 출퇴근 기록기</span><br>하루를 매듭지을 시간입니다. 침대로 가기 전 퇴근 펀치를 준비하세요.`;
}