function startCountdown() {
    // Đặt mục tiêu: Đếm ngược 3 ngày kể từ thời điểm hiện tại khi chạy trang
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 3);

    function updateTimer() {
        const now = new Date().getTime();
        const difference = targetDate - now;

        if (difference <= 0) {
            clearInterval(timerInterval);
            document.getElementById("countdown").innerHTML = "<h3>Chương trình ưu đãi đã kết thúc!</h3>";
            return;
        }

        // Tính toán số Ngày, Giờ, Phút, Giây từ khoảng thời gian chênh lệch
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        // Hiển thị lên giao diện HTML (Thêm số 0 ở trước nếu số nhỏ hơn 10)
        document.getElementById("days").innerText = days < 10 ? "0" + days : days;
        document.getElementById("hours").innerText = hours < 10 ? "0" + hours : hours;
        document.getElementById("minutes").innerText = minutes < 10 ? "0" + minutes : minutes;
        document.getElementById("seconds").innerText = seconds < 10 ? "0" + seconds : seconds;
    }


    updateTimer(); 
    const timerInterval = setInterval(updateTimer, 1000);
}


function initAccordion() {
    const headers = document.querySelectorAll(".accordion-header");

    headers.forEach(header => {
        header.addEventListener("click", function() {
            const currentItem = this.parentElement;
            const isActive = currentItem.classList.contains("active");

            // Đóng tất cả các mục đang mở khác trước (Tạo hiệu ứng đóng mở mượt)
            document.querySelectorAll(".accordion-item").forEach(item => {
                item.classList.remove("active");
                item.querySelector(".icon").innerText = "+";
            });

            // Nếu mục hiện tại chưa mở thì tiến hành mở nó ra
            if (!isActive) {
                currentItem.classList.add("active");
                this.querySelector(".icon").innerText = "−";
            }
        });
    });
}

document.addEventListener("DOMContentLoaded", () => {
    startCountdown();
    initAccordion();
});