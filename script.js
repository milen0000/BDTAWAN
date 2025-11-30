// ฟังก์ชันสำหรับเล่นเพลงวันเกิด
// ฟังก์ชันนี้จะถูกเรียกโดยปุ่ม "เปิดเพลงฉลอง!" และเมื่อหน้าโหลด (เล่นอัตโนมัติ)
function playMusic() {
    const song = document.getElementById('birthday-song');
    
    // ตรวจสอบว่ามีองค์ประกอบเพลงอยู่หรือไม่
    if (!song) return;

    if (song.paused) {
        // ใช้ Promise เพื่อพยายามเล่นเพลง (จัดการกรณีเบราว์เซอร์บล็อก)
        const playPromise = song.play();
        
        if (playPromise !== undefined) {
            playPromise.then(_ => {
                // เล่นสำเร็จ
                console.log("เพลงเริ่มเล่นอัตโนมัติแล้ว");
            }).catch(error => {
                // ถ้าเบราว์เซอร์บล็อกการเล่นอัตโนมัติ
                console.error("Auto-play was blocked. User needs to click 'เปิดเพลงฉลอง!'.", error);
            });
        }
    }
}

// ฟังก์ชันสำหรับแสดงเวลา/ข้อความ
function updateTimeDisplay() {
    const timeDisplay = document.getElementById('time-display');
    if (!timeDisplay) return;
    
    const now = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' };
    timeDisplay.textContent = 'เวลาปัจจุบัน: ' + now.toLocaleDateString('th-TH', options);
}

// เรียกฟังก์ชันเมื่อโหลดหน้าเว็บ
window.onload = function() {
    updateTimeDisplay();
    // อัพเดททุกวินาที
    setInterval(updateTimeDisplay, 1000); 
    
    // ********* สำคัญ: สั่งให้เพลงเริ่มเล่นทันทีที่หน้าเว็บโหลด *********
    playMusic();
};