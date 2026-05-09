document.addEventListener('DOMContentLoaded', function() {
    // 创建小爱心并设置动画
    function createSmallHearts() {
        const smallHeartsContainer = document.querySelector('.small-hearts');
        const numHearts = 40; // 小爱心数量

        for (let i = 0; i < numHearts; i++) {
            const smallHeart = document.createElement('div');
            smallHeart.className = 'small-heart';

            // 随机起始位置（在屏幕边缘）
            const startAngle = (i / numHearts) * 2 * Math.PI;
            const startRadius = Math.max(window.innerWidth, window.innerHeight) * 0.6;
            const startX = Math.cos(startAngle) * startRadius;
            const startY = Math.sin(startAngle) * startRadius;

            // 目标位置（围绕大爱心形成心形轮廓）
            // 使用心形参数方程计算目标位置
            const t = (i / numHearts) * 2 * Math.PI;
            // 心形参数方程：x = 16sin³(t), y = 13cos(t) - 5cos(2t) - 2cos(3t) - cos(4t)
            const heartX = 16 * Math.pow(Math.sin(t), 3);
            const heartY = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));

            // 缩放心形大小，使小爱心围绕大爱心
            const scale = 18; // 增大缩放比例，使小爱心完全包围大爱心
            const endX = heartX * scale;
            const endY = heartY * scale;

            // 设置小爱心的初始位置
            smallHeart.style.left = `calc(50% + ${startX}px)`;
            smallHeart.style.top = `calc(50% + ${startY}px)`;

            // 设置CSS变量
            smallHeart.style.setProperty('--start-x', `${startX}px`);
            smallHeart.style.setProperty('--start-y', `${startY}px`);
            smallHeart.style.setProperty('--end-x', `${endX}px`);
            smallHeart.style.setProperty('--end-y', `${endY}px`);

            // 设置动画
            smallHeart.style.animation = `smallHeartMove 4s ease-in-out ${i * 0.05}s forwards`;

            // 设置颜色
            const colors = ['#ff4081', '#ff80ab', '#f50057', '#e91e63'];
            const color = colors[Math.floor(Math.random() * colors.length)];
            smallHeart.style.backgroundColor = color;

            // 设置伪元素颜色
            const style = document.createElement('style');
            style.textContent = `
                .small-heart:nth-child(${i + 1})::before,
                .small-heart:nth-child(${i + 1})::after {
                    background-color: ${color} !important;
                }
            `;
            document.head.appendChild(style);

            smallHeartsContainer.appendChild(smallHeart);
        }
    }

    // 创建鲜花并设置动画
    function createFlowers() {
        const flowersContainer = document.querySelector('.flowers');
        const flowerTypes = ['🌹', '🌸', '🌺', '🌷', '🌻'];
        const numFlowers = 15; // 鲜花数量

        for (let i = 0; i < numFlowers; i++) {
            const flower = document.createElement('div');
            flower.className = 'flower';
            flower.textContent = flowerTypes[Math.floor(Math.random() * flowerTypes.length)];

            // 随机水平位置，扩大分布范围
            const leftPosition = Math.random() * 90 + 5; // 5% 到 95% 之间，分布更广
            flower.style.left = `${leftPosition}%`;

            // 随机垂直位置，使鲜花分布更散
            const topPosition = Math.random() * 80 + 10; // 10% 到 90% 之间
            flower.style.top = `${topPosition}%`;

            // 设置动画延迟和持续时间
            const delay = 4.5 + i * 0.3; // 在小爱心组合成大爱心后开始
            const duration = 2 + Math.random() * 2; // 2-4秒之间
            flower.style.animation = `flowerFall ${duration}s ease-in-out ${delay}s forwards`;

            flowersContainer.appendChild(flower);
        }
    }

    // 初始化动画
    createSmallHearts();
    createFlowers();
});