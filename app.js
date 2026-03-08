const canvas = document.getElementById('pinkboard');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Cấu hình thông số trái tim
const settings = {
    particles: {
        length: 2500, // Tăng số lượng hạt lên để lấp đầy không gian bên trong
    },
};

// Lấy tọa độ điểm trên đường cong trái tim (phần viền)
function pointOnHeart(t) {
    return {
        x: 160 * Math.pow(Math.sin(t), 3),
        y: 130 * Math.cos(t) - 50 * Math.cos(2 * t) - 20 * Math.cos(3 * t) - 10 * Math.cos(4 * t)
    };
}

// Hàm tính toán nhịp đập
let time = 0;
function getHeartbeat() {
    time += 0.05;
    return 1 + 0.15 * Math.sin(time) + 0.05 * Math.sin(time * 2);
}

class Particle {
    constructor() {
        this.reset();
    }

    reset() {
        const t = Math.PI * 2 * Math.random(); // Góc ngẫu nhiên
        const pos = pointOnHeart(t);

        // --- PHÂN BỔ HẠT VÀO BÊN TRONG VÀ VIỀN ---
        let distanceScale;
        let type = Math.random();

        if (type > 0.6) {
            // 40% hạt tập trung ở viền và hào quang lân cận
            distanceScale = 1 + (Math.random() * 0.1 - 0.05);
        } else {
            // 60% hạt lấp đầy bên trong
            // Dùng Math.sqrt() để dàn đều diện tích, nhân 0.95 để hạt không đè sát vạch viền
            distanceScale = Math.sqrt(Math.random()) * 0.95;
        }

        this.baseX = pos.x * distanceScale;
        this.baseY = -pos.y * distanceScale; // Đảo trục Y

        // Độ nhiễu (scatter) để các hạt trông tự nhiên hơn
        const scatter = Math.random() * 5;
        const angle = Math.random() * Math.PI * 2;

        this.x = this.baseX + Math.cos(angle) * scatter;
        this.y = this.baseY + Math.sin(angle) * scatter;

        // Kích thước và màu sắc ngẫu nhiên
        this.size = Math.random() * 1.5 + 0.5;
        this.color = `hsla(${Math.random() * 20 + 330}, 100%, 70%, ${Math.random() * 0.8 + 0.2})`;
    }

    draw(scale) {
        const drawX = this.x * scale + canvas.width / 2;
        const drawY = this.y * scale + canvas.height / 2;

        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(drawX, drawY, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

// Khởi tạo mảng hạt
const particles = [];
for (let i = 0; i < settings.particles.length; i++) {
    particles.push(new Particle());
}

// Vòng lặp vẽ
function render() {
    // Làm mờ khung hình cũ để tạo vệt đuôi sáng (trail effect)
    ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const scale = getHeartbeat(); // Lấy tỷ lệ nhịp đập hiện tại

    for (let i = 0; i < particles.length; i++) {
        // Tỷ lệ tự reset để tạo hiệu ứng nhấp nháy lấp lánh liên tục
        if (Math.random() > 0.95) {
            particles[i].reset();
        }
        particles[i].draw(scale);
    }

    requestAnimationFrame(render);
}

// Cập nhật canvas khi đổi kích thước cửa sổ
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

render();