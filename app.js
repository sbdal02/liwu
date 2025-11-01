// 弹窗消息内容数组
const popupMessages = [
    '生活就像海洋，只有意志坚强的人才能到达彼岸',
    '每天都要元气满满哦',
    '愿你被世界温柔以待',
    '保持热爱，奔赴山海',
    '今天的你也很棒',
    '要开心呀',
    '愿所有美好都如期而至',
    '人间值得',
    '愿你永远闪闪发光',
    '每一天都是新的开始',
    '生活很苦，但你很甜',
    '愿你前程似锦',
    '纵然平凡，也是限量版',
    '愿你历尽千帆，归来仍是少年',
    '春风十里不如你',
    '愿你永远年轻，永远热泪盈眶',
    '星光不问赶路人，时光不负有心人',
    '愿你眼中有光，心中有爱',
    '愿你此生尽兴，赤诚善良'
];

// 弹窗主题样式数组
const popupThemes = [
    'theme-blue',
    'theme-green',
    'theme-orange',
    'theme-purple',
    'theme-pink',
    'theme-yellow',
    'theme-cyan',
    'theme-red',
    'theme-indigo',
    'theme-lavender',
    'theme-mint',
    'theme-peach',
    'theme-sky'
];

// 弹窗动画样式数组
const popupAnimations = [
    'anim-top',
    'anim-bottom',
    'anim-left',
    'anim-right',
    'anim-topleft',
    'anim-topright',
    'anim-bottomleft',
    'anim-bottomright'
];

// 全局变量
let popupInterval = null;
let popupCount = 0;
const MAX_POPUPS = 420;
const POPUP_INTERVAL = 100;

// 工具函数：从数组中随机选择一个元素
function getRandomElement(array) {
    return array[Math.floor(Math.random() * array.length)];
}

// 工具函数：在指定范围内生成随机数
function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min)) + min;
}

// 创建并显示一个弹窗
function createPopup() {
    // 限制弹窗数量
    if (popupCount >= MAX_POPUPS) {
        return;
    }
    
    // 创建弹窗元素
    const popup = document.createElement('div');
    popup.className = 'popup ' + getRandomElement(popupThemes) + ' ' + getRandomElement(popupAnimations);
    
    // 创建弹窗头部
    const header = document.createElement('div');
    header.className = 'header';
    
    const title = document.createElement('span');
    title.className = 'title';
    title.textContent = '提示';
    
    const icon = document.createElement('span');
    icon.className = 'icon';
    icon.textContent = '💖';
    
    header.appendChild(icon);
    header.appendChild(title);
    
    // 创建弹窗内容
    const content = document.createElement('div');
    content.className = 'content';
    content.textContent = getRandomElement(popupMessages);
    
    // 组装弹窗
    popup.appendChild(header);
    popup.appendChild(content);
    
    // 设置弹窗位置
    const { innerWidth, innerHeight } = window;
    const popupWidth = 230;
    const popupHeight = 65;
    const margin = 5;
    
    const left = getRandomInt(margin, Math.max(margin, innerWidth - popupWidth - margin));
    const top = getRandomInt(margin, Math.max(margin, innerHeight - popupHeight - margin));
    const rotation = getRandomInt(-5, 5);
    
    popup.style.left = left + 'px';
    popup.style.top = top + 'px';
    popup.style.transform = 'rotate(' + rotation + 'deg)';
    popup.style.zIndex = String(100 + popupCount);
    
    // 添加到页面
    document.getElementById('popup-layer').appendChild(popup);
    
    // 增加计数
    popupCount++;
}

// 开始显示弹窗的定时器
function startPopupInterval() {
    // 防止重复启动
    if (popupInterval) {
        return;
    }
    
    // 设置定时器
    popupInterval = setInterval(() => {
        createPopup();
        
        // 达到最大弹窗数时停止
        if (popupCount >= MAX_POPUPS) {
            clearInterval(popupInterval);
            popupInterval = null;
        }
    }, POPUP_INTERVAL);
}

// 开始按钮点击处理函数
function handleStart() {
    // 隐藏开始弹窗
    const startBackdrop = document.getElementById('start-backdrop');
    startBackdrop.setAttribute('aria-hidden', 'true');
    startBackdrop.style.display = 'none';
    
    // 播放背景音乐
    const bgMusic = document.getElementById('bgMusic');
    bgMusic.volume = 0.6;
    bgMusic.loop = true;
    bgMusic.play().catch(error => {
        console.log('音乐播放失败:', error);
    });
    
    // 显示右下角按钮
    const floatBalls = document.querySelector('.float-balls');
    if (floatBalls) {
        setTimeout(() => {
            floatBalls.classList.add('show');
        }, 100);
    }
    
    // 开始显示弹窗
    startPopupInterval();
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function () {
    const confirmBtn = document.getElementById('confirm-btn');
    confirmBtn.addEventListener('click', handleStart);
    
    // 支持回车键确认
    document.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') {
            handleStart();
        }
    });
});