// ۱. نمایش نام‌ها (۴ ثانیه) سپس نمایش لودینگ
setTimeout(() => {
    const loader = document.getElementById('loader');
    loader.style.display = 'flex';

    // ۲. بعد از ۱.۵ ثانیه لودینگ مخفی و فرم ظاهر شود
    setTimeout(() => {
        loader.style.display = 'none';
        const form = document.querySelector('.puzzle-form');
        form.style.opacity = '1';
        typeWriter();
    }, 1500);
}, 4000);

// تابع تایپ
const textElement = document.getElementById('typing-text');
const originalText = "تخصص: بازی‌ساز و انیماتور";
textElement.textContent = '';
let i = 0;
function typeWriter() {
    if (i < originalText.length) {
        textElement.textContent += originalText.charAt(i);
        i++;
        setTimeout(typeWriter, 100);
    }
}