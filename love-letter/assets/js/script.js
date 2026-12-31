/* assets/js/script.js */

const config = {
    nickname: "亲爱的你",
    texts: [
        "Hi，当你拆开这封信的时候，",
        "窗外的烟花大概已经升起来了。",
        "这一年辛苦啦，谢谢你一直在。",
        "旧的一年就要翻篇了，",
        "我想把新年的第一句祝福，",
        "写给你：2027，我们还要一起走。",
        "愿你岁岁平安，也愿我们年年有今日。",
        "新年快乐，我最喜欢的人。"
    ],
    signature: "爱你的我",
    date: "2026.12.31"
};

document.addEventListener('DOMContentLoaded', () => {
    const envelope = document.getElementById('envelope-container');
    const letter = document.getElementById('letter-container');
    const bgm = document.getElementById('bgm');
    const textArea = document.getElementById('text-area');

    let isOpened = false;

    envelope.addEventListener('click', () => {
        if (isOpened) return;
        isOpened = true;

        // 尝试播放音乐
        if(bgm) {
            bgm && bgm.play().then(() => {
                console.log("BGM playing");
            }).catch(e => {
                console.log("Autoplay blocked, usually needs explicit interaction", e);
            });
        }

        // 隐藏信封
        envelope.style.opacity = '0';
        
        setTimeout(() => {
            envelope.style.display = 'none';
            // 显示信纸
            letter.style.display = 'block';
            
            // 强制重绘以触发 transition
            letter.offsetHeight; 
            letter.style.opacity = '1';

            setTimeout(() => {
                startTyping();
                startParticles(); 
            }, 500);
        }, 1000); // 1秒后执行
    });

    // 初始化内容
    document.getElementById('nickname').innerText = config.nickname;
    document.getElementById('signature').innerText = config.signature;
    document.getElementById('date').innerText = config.date;

    // 打字机效果
    function startTyping() {
        let lineIndex = 0;
        let charIndex = 0;
        let currentContent = "";

        function type() {
            if (lineIndex < config.texts.length) {
                let line = config.texts[lineIndex];
                if (charIndex < line.length) {
                    currentContent += line.charAt(charIndex);
                    textArea.innerHTML = currentContent + "<span class='cursor'>|</span>";
                    charIndex++;
                    setTimeout(type, 70); // 打字速度
                } else {
                    currentContent += "<br>"; // 换行
                    lineIndex++;
                    charIndex = 0;
                    setTimeout(type, 280); // 行间停顿
                }
            } else {
                textArea.innerHTML = currentContent; // 移除光标
            }
        }
        type();
    }

    // 爱心飘落特效
    function startParticles() {
        setInterval(() => {
            const heart = document.createElement('div');
            heart.classList.add('heart-particle');
            heart.innerText = ['❤️', '💕', '🥰', '🌹'][Math.floor(Math.random() * 4)]; // 随机图标
            
            // 随机位置和大小
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.fontSize = (Math.random() * 20 + 10) + 'px';
            
            // 随机下落时间
            heart.style.animationDuration = (Math.random() * 3 + 2) + 's'; 
            
            document.body.appendChild(heart);

            // 动画结束后移除元素，防止内存泄漏
            setTimeout(() => {
                heart.remove();
            }, 5000);
        }, 300); // 每0.3秒生成一个
    }
});