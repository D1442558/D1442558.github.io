// 1. 占卜資料庫（集中管理，方便修改）
const fortunes = [
    {
        name: "🌟 大吉大利",
        description: "整體運勢旺到不行！",
        work: "升職加薪指日可待，提案都能順利過關。",
        study: "考試進步神速，讀書效率奇佳。",
        love: "單身者有艷遇，有伴者甜蜜升溫。",
        money: "財神爺眷顧，可能會有意外之財。",
        conclusion: "今天就大膽去做你想做的事吧！幸運女神站在你這邊。"
    },
    {
        name: "☀️ 陽光普照",
        description: "平順溫馨的一天。",
        work: "按部就班，能夠穩穩完成所有任務。",
        study: "穩扎穩打，理解力明顯提升。",
        love: "平淡就是福，享受簡單的相處光陰。",
        money: "收支平衡，適合做長遠的理財規劃。",
        conclusion: "保持微笑，好運自然會被你吸引過來！"
    },
    {
        name: "☁️ 韜光養晦",
        description: "今天適合稍微放慢腳步。",
        work: "有些小卡關，但多問問前輩就能迎刃而解。",
        study: "遇到瓶頸沒關係，換個環境讀書會有新啟發。",
        love: "溝通稍微有點不順，多點耐心與包容。",
        money: "避免衝動購物，守住荷包最重要。",
        conclusion: "休息是為了走更長遠的路，給自己泡杯熱茶吧！"
    },
    {
        name: "🌈 雨後春筍",
        description: "充滿生機與新機會。",
        work: "會有新的合作潛力出現，請好好把握。",
        study: "找到適合自己的學習方法，茅塞頓開。",
        love: "舊有的誤會冰釋，關係更進一步。",
        money: "之前的投資開始看到回報。",
        conclusion: "換個角度看世界，每個轉角都有驚喜！"
    },
    {
        name: "🔮 神秘莫測",
        description: "充滿未知變數，但有意外收穫。",
        work: "計劃趕不上變化，考驗你的臨場反應。",
        study: "可能會被抽考，但其實你都準備好了。",
        love: "有暗戀對象的話，今天或許是個表白的好時機。",
        money: "可能有不預期的開銷，請謹慎理財。",
        conclusion: "相信你的直覺，它會帶領你走向正確的道路。"
    },
    {
        name: "🔥 熱情如火",
        description: "動力十足，適合衝刺。",
        work: "效率破表，一個人當兩個人用。",
        study: "趕報告或複習進度神速，專注力100%。",
        love: "魅力四射，走到哪都是焦點。",
        money: "偏財運佳，但切忌貪心。",
        conclusion: "燃燒你的小宇宙吧！今天是你的主場。"
    },
    {
        name: "🍃 隨遇而安",
        description: "順其自然就是最好的安排。",
        work: "不要太過執著於小節，看大方向就好。",
        study: "讀不下去就先去散散步，不要硬撐。",
        love: "一切隨緣，不強求反而會有好結果。",
        money: "平平淡淡，沒有大筆進帳也沒有大筆流失。",
        conclusion: "深呼吸，放輕鬆，宇宙有它的安排。"
    },
    {
        name: "⚡ 靈光乍現",
        description: "創意滿滿的一天。",
        work: "點子源源不絕，適合進行腦力激盪。",
        study: "對複雜的理論突然有了頓悟。",
        love: "給伴侶一個小驚喜，感情大加分。",
        money: "或許能想出新的賺錢點子。",
        conclusion: "把你腦子裡的酷點子都寫下來吧！"
    },
    {
        name: "🛡️ 穩如泰山",
        description: "基礎扎實，不怕任何挑戰。",
        work: "你的專業能力深受長官與同事信賴。",
        study: "基本功很棒，不怕變化題。",
        love: "給人滿滿的安全感，是很可靠的伴侶。",
        money: "定存或低風險投資獲利穩定。",
        conclusion: "你就像一座山一樣堅強，繼續保持你的步調！"
    },
    {
        name: "✨ 星光閃耀",
        description: "今天是你的高光時刻。",
        work: "表現優異，有機會獲得公開表揚或嘉獎。",
        study: "成績亮眼，成為同學眼中的學霸。",
        love: "浪漫氛圍滿滿，對方眼裡只有你。",
        money: "有機會獲得獎金、紅包或禮物。",
        conclusion: "盡情發光發熱吧，這個世界需要你的光芒！"
    }
];

// 2. DOM 元素取得
const drawBtn = document.getElementById('draw-btn');
const redrawBtn = document.getElementById('redraw-btn');
const startScreen = document.getElementById('start-screen');
const resultScreen = document.getElementById('result-screen');

// 結果卡片元素
const resultName = document.getElementById('result-name');
const resultDesc = document.getElementById('result-desc');
const resultWork = document.getElementById('result-work');
const resultStudy = document.getElementById('result-study');
const resultLove = document.getElementById('result-love');
const resultMoney = document.getElementById('result-money');
const resultConclusion = document.getElementById('result-conclusion');

// 3. 綁定事件
drawBtn.addEventListener('click', doFortuneTelling);
redrawBtn.addEventListener('click', resetFortune);

function doFortuneTelling() {
    // 隱藏開始按鈕
    startScreen.classList.add('hidden');
    resultScreen.classList.add('hidden');
    
    // 建立載入動畫 (三個點的特效)
    const loadingDiv = document.createElement('div');
    loadingDiv.className = 'loading';
    loadingDiv.innerHTML = '<div></div><div></div><div></div><div></div>';
    loadingDiv.id = 'loading-anim';
    startScreen.parentNode.insertBefore(loadingDiv, resultScreen);
    
    // 模擬抽卡延遲 (1.5秒) 增加神秘感與期待感
    setTimeout(() => {
        const loadingAnim = document.getElementById('loading-anim');
        if (loadingAnim) loadingAnim.remove();
        
        displayResult();
    }, 1500);
}

function displayResult() {
    // 隨機抽選結果
    const randomIndex = Math.floor(Math.random() * fortunes.length);
    const fortune = fortunes[randomIndex];

    // 填充資料到畫面上
    resultName.textContent = fortune.name;
    resultDesc.textContent = fortune.description;
    resultWork.textContent = `💼 工作：${fortune.work}`;
    resultStudy.textContent = `📚 學業：${fortune.study}`;
    resultLove.textContent = `❤️ 愛情：${fortune.love}`;
    resultMoney.textContent = `💰 金錢：${fortune.money}`;
    resultConclusion.textContent = fortune.conclusion;

    // 顯示結果畫面 (觸發淡入動畫)
    resultScreen.classList.remove('hidden');
}

function resetFortune() {
    // 隱藏結果，顯示首頁按鈕
    resultScreen.classList.add('hidden');
    startScreen.classList.remove('hidden');
}

// 4. 背景 Canvas 星空特效
const canvas = document.getElementById('starfield');
const ctx = canvas.getContext('2d');

let stars = [];

function initStars() {
    // 讓 Canvas 填滿整個視窗
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    stars = [];
    
    // 根據視窗大小決定星星數量，避免手機上太密集
    const MathArea = canvas.width * canvas.height;
    const numStars = Math.floor(MathArea / 2500); 
    
    for (let i = 0; i < numStars; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 1.5,
            alpha: Math.random(),
            speed: Math.random() * 0.03 + 0.01 // 星星閃爍的速度
        });
    }
}

function drawStars() {
    // 清除上一幀
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#ffffff';
    
    stars.forEach(star => {
        ctx.globalAlpha = star.alpha;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();
        
        // 星星閃爍效果 (透明度漸變)
        star.alpha += star.speed;
        if (star.alpha > 1 || star.alpha < 0) {
            star.speed = -star.speed; // 反轉漸變方向
        }
    });
    
    // 恢復全不透明給下一個繪圖使用 (雖然這裡只有星星)
    ctx.globalAlpha = 1;
    requestAnimationFrame(drawStars);
}

// 監聽視窗大小變化以重繪星空
window.addEventListener('resize', initStars);

// 頁面載入時初始化星空
initStars();
drawStars();
