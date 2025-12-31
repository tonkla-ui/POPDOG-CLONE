const popdog = document.getElementById('popdog');
const scoreDisplay = document.getElementById('score');
const popSound = document.getElementById('pop-sound');

let score = 0;

// ฟังก์ชันสำหรับ "เปิดปาก"
function openMouth(e) {
    if (e) e.preventDefault(); // ป้องกัน Browser ทำงานซ้ำซ้อน
    popdog.src = 'popdog-open.png';
    
    // เล่นเสียง (Reset เวลาเริ่มใหม่ทุกครั้งที่กด)
    popSound.currentTime = 0;
    const sound = new Audio('pop.mp3'); sound.play();
}

// ฟังก์ชันสำหรับ "ปิดปาก" และเพิ่มคะแนน
function closeMouth(e) {
    if (e) e.preventDefault();
    if (popdog.src.includes('popdog-open.png')) {
        popdog.src = 'popdog-closed.png';
        score++;
        scoreDisplay.textContent = score;
    }
}

// รองรับ Mouse
popdog.addEventListener('mousedown', openMouth);
popdog.addEventListener('mouseup', closeMouth);

// รองรับมือถือ (Touch)
popdog.addEventListener('touchstart', openMouth, { passive: false });
popdog.addEventListener('touchend', closeMouth, { passive: false });

// กันเหนียว: ถ้าลากนิ้วออกจากภาพให้ปิดปากด้วย
popdog.addEventListener('touchcancel', closeMouth);