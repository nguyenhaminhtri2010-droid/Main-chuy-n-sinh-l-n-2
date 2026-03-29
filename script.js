const homeScreen = document.getElementById('home-screen');
const quizScreen = document.getElementById('quiz-screen');
const endScreen = document.getElementById('end-screen');

const startBtn = document.getElementById('start-btn');
const saveScoreBtn = document.getElementById('save-score-btn');

// Hàm chuyển màn hình
function showScreen(screen) {
    [homeScreen, quizScreen, endScreen].forEach(s => s.classList.add('hidden'));
    screen.classList.remove('hidden');
}

// Bắt đầu Quiz
startBtn.addEventListener('click', () => {
    showScreen(quizScreen);
    // Tại đây bạn có thể gọi hàm load câu hỏi từ Firebase
});

// Lưu điểm (Giả lập)
saveScoreBtn.addEventListener('click', () => {
    const name = document.getElementById('username').value;
    if (name === "") {
        alert("Vui lòng nhập tên!");
        return;
    }
    console.log(`Đang lưu điểm cho: ${name}`);
    alert("Điểm của bạn đã được lưu (giả lập)!");
    showScreen(homeScreen);
});