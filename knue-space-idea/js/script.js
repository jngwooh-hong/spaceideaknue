// 모바일 메뉴 열기와 닫기
const menuBtn = document.querySelector("#menuBtn");
const navMenu = document.querySelector("#navMenu");

if (menuBtn) {
    menuBtn.addEventListener("click", () => {
        navMenu.classList.toggle("open");
    });
}

// 다크모드 켜기와 끄기
const darkBtn = document.querySelector("#darkBtn");

if (darkBtn) {
    darkBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark");
    });
}

// 아이디어 제안 페이지의 입력 글자 수 표시
const ideaText = document.querySelector("#ideaText");
const textCount = document.querySelector("#textCount");

if (ideaText && textCount) {
    ideaText.addEventListener("input", () => {
        textCount.textContent = ideaText.value.length;
    });
}

// 추가 의견의 입력 글자 수 표시
const extraOpinion = document.querySelector("#extraOpinion");
const extraCount = document.querySelector("#extraCount");

if (extraOpinion && extraCount) {
    extraOpinion.addEventListener("input", () => {
        extraCount.textContent = extraOpinion.value.length;
    });
}

// 작성한 설문 응답 미리보기
const submitIdea = document.querySelector("#submitIdea");

if (submitIdea) {
    submitIdea.addEventListener("click", () => {
        const ideaTitle = document.querySelector("#ideaTitle");
        const ideaPreview = document.querySelector("#ideaPreview");
        const previewFavorite = document.querySelector("#previewFavorite");
        const previewFrequency = document.querySelector("#previewFrequency");
        const previewReason = document.querySelector("#previewReason");
        const previewTitle = document.querySelector("#previewTitle");
        const previewText = document.querySelector("#previewText");
        const previewExtra = document.querySelector("#previewExtra");

        // :checked는 현재 선택된 라디오 버튼을 찾는 CSS 선택자
        const favorite = document.querySelector('input[name="favorite"]:checked');
        const frequency = document.querySelector('input[name="frequency"]:checked');
        const reason = document.querySelector('input[name="reason"]:checked');

        previewFavorite.textContent = favorite.value;
        previewFrequency.textContent = frequency.value;
        previewReason.textContent = reason.value;
        // 8~9주차 조건문: 빈 입력칸은 작성하지 않음으로 표시
        if (ideaTitle.value === "") {
            previewTitle.textContent = "작성하지 않음";
        } else {
            previewTitle.textContent = ideaTitle.value;
        }
        if (ideaText.value === "") {
            previewText.textContent = "작성하지 않음";
        } else {
            previewText.textContent = ideaText.value;
        }
        if (extraOpinion.value === "") {
            previewExtra.textContent = "작성하지 않음";
        } else {
            previewExtra.textContent = extraOpinion.value;
        }

        // hidden 클래스를 제거하여 응답 내용을 화면에 표시
        ideaPreview.classList.remove("hidden");
    });
}
