document.addEventListener("DOMContentLoaded", () => {

    const canvas = document.getElementById("profileCanvas");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const img = new Image();
    img.src = "assets/profile.jpg";

    const SIZE = canvas.width;
    const GAP = 5;
    const DOT_RADIUS = 2;

    img.onload = () => {
        ctx.clearRect(0, 0, SIZE, SIZE);

        /* ===== Maintain aspect ratio & center image ===== */

        const imgRatio = img.width / img.height;
        const canvasRatio = 1;

        let drawWidth, drawHeight, offsetX, offsetY;

        if (imgRatio > canvasRatio) {
            drawHeight = SIZE;
            drawWidth = imgRatio * SIZE;
            offsetX = -(drawWidth - SIZE) / 2;
            offsetY = 0;
        } else {
            drawWidth = SIZE;
            drawHeight = SIZE / imgRatio;
            offsetX = 0;
            offsetY = -(drawHeight - SIZE) / 2;
        }

        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);

        const imageData = ctx.getImageData(0, 0, SIZE, SIZE);
        ctx.clearRect(0, 0, SIZE, SIZE);

        /* ===== Circular mask + dots ===== */

        const center = SIZE / 2;
        const radius = SIZE / 2;

        for (let y = 0; y < SIZE; y += GAP) {
            for (let x = 0; x < SIZE; x += GAP) {

                const dx = x - center;
                const dy = y - center;

                if (dx * dx + dy * dy > radius * radius) continue;

                const index = (y * SIZE + x) * 4;
                const alpha = imageData.data[index + 3];

                if (alpha > 120) {
                    const r = imageData.data[index];
                    const g = imageData.data[index + 1];
                    const b = imageData.data[index + 2];

                    ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
                    ctx.beginPath();
                    ctx.arc(x, y, DOT_RADIUS, 0, Math.PI * 2);
                    ctx.fill();
                }
            }
        }
    };

    img.onerror = () => {
        console.error("Put image at: assets/profile.jpg");
    };

});
