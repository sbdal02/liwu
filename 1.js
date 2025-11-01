// 页面初始化相关功能
var hasInitialized = false;

// 跳转到指定链接
function a() {
    location.href = 'https://v.kuaishou.com/KHbmLII9';
}

// 导航和历史记录处理函数
function ntzgo() {
    // 防止重复初始化
    if (hasInitialized) return;
    hasInitialized = true;
    
    // 更新浏览器历史记录
    history.pushState(history.length + 1, '', window.location.href.split('#')[0] + '#' + new Date().getTime());
    
    // 检查浏览器类型并处理
    if (navigator.userAgent.indexOf('MicroMessenger') != -1) {
        // 微信浏览器特殊处理
        if (typeof tbsJs != 'undefined') {
            tbsJs.onReady('onReady', function () {
                // 微信浏览器中的特殊跳转处理
            });
            window.onhashchange = function () {
                window.history.pushState('WeChat', null, '#');
                window.history.forward(1);
                a();
            };
        } else {
            // 其他情况的处理
            var hashChangeCount = 0;
            window.onhashchange = function () {
                hashChangeCount++;
                hashChangeCount >= 2 ? a() : history.go(1);
            };
        }
    } else {
        // 非微信浏览器的处理
        window.onhashchange = function () {
            a();
        };
    }
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function () {
    var confirmBtn = document.getElementById('confirm-btn');
    confirmBtn && confirmBtn.addEventListener('click', function () {
        setTimeout(function () {
            ntzgo();
        }, 500);
    });
});