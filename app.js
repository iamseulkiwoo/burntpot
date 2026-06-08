let isClockedIn = false;

// 페이지가 켜질 때 저녁 8시 이후면 자동으로 밤 대기 상태로 세팅
window.onload = function() {
    const hours = new Date().getHours();
    if (hours >= 20 || hours < 6) {
        setDarkModeState();
    }
};

function triggerPunch() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit', hour12: false });
    const dateString = (now.getMonth() + 1) + '/' + now.getDate();
    const logArea = document.getElementById("stamp-log");

    if (!isClockedIn) {
        // ☀️ 출근 펀치 (기상)
        document.getElementById("app").className = "light-mode";
        document.getElementById("snd-punch-in").play();
        
        // 오지 스톱모션 변경
        const doll = document.getElementById("augie-doll");
        doll.className = "sleeping"; 
        setTimeout(() => { doll.className = "wakeup"; }, 150); // 투박하게 덜컹거리는 모션

        // 문구 변경 (시스템A + 감성B 조합)
        document.getElementById("detox-message").innerHTML = "<b>탄 냄비 출퇴근 기록기</b> 찰칵.<br>맑아진 정신으로 온전히 깨어날 시간, 스마트폰 너머의 진짜 내 하루가 시작됩니다.";
        
        // 타임카드 도장 각인 (출근은 빨간색 글씨)
        logArea.innerHTML += `<div style="color: #d45b45; font-weight:bold;">☀️ IN  [${dateString}] ${timeString}</div>`;
        isClockedIn = true;

        // 3초 룰: 스마트폰에 머물지 않도록 경고창으로 제동 걸기
        setTimeout(() => {
            alert("오지 출근 도장 완료! 이제 화면을 닫고 고유 궤도로 움직이세요. 냄비가 타기 전에!");
        }, 1500);

    } else {
        // 🌙 퇴근 펀치 (마감)
        document.getElementById("app").className = "dark-mode";
        document.getElementById("snd-punch-out").play();
        
        const doll = document.getElementById("augie-doll");
        doll.className = "wakeup";
        setTimeout(() => { doll.className = "sleeping"; }, 150);

        document.getElementById("detox-message").innerHTML = "<b>탄 냄비 출퇴근 기록기</b> 찰칵.<br>오늘 밤의 번아웃 액땜 완료. 이제 도파민의 은하수 대신 조용한 밤의 어둠 속으로 퇴근합니다.";
        
        // 타임카드 도장 각인 (퇴근은 파란색 글씨)
        logArea.innerHTML += `<div style="color: #4671a3; font-weight:bold;">🌙 OUT [${dateString}] ${timeString}</div>`;
        isClockedIn = false;

        // 밤에는 3초 후 화면을 아예 깜깜하게 암전 처리 (완벽한 디톡스)
        setTimeout(() => {
            document.getElementById("app").style.backgroundColor = "#000000";
            document.getElementById("app").style.transition = "background-color 2s ease";
            document.getElementById("detox-message").innerText = "액땜 완수. 이제 불을 끕니다.";
            document.getElementById("punch-button").style.display = "none";
            document.getElementById("augie-doll").style.opacity = "0.1";
        }, 3000);
    }
}

function setDarkModeState() {
    isClockedIn = true;
    document.getElementById("app").className = "dark-mode";
    document.getElementById("detox-message").innerHTML = "하루를 매듭지을 시간입니다. 침대로 가기 전 퇴근 펀치를 준비하세요.";
}