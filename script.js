function createSpark() {
    const spark = document.createElement('div');
    spark.classList.add('spark');
    
    // موقعیت تصادفی اطراف درخت (متمرکز در ناحیه درخت)
    const angle = Math.random() * Math.PI * 2;
    const distance = Math.random() * 160 + 40;
    const x = 150 + distance * Math.cos(angle);
    const y = 225 + distance * Math.sin(angle) * 0.8;
    
    spark.style.left = x + 'px';
    spark.style.top = y + 'px';
    
    spark.style.animationDelay = Math.random() * 3 + 's';
    spark.style.opacity = Math.random() * 0.6 + 0.4;
    
    document.querySelector('.container').appendChild(spark);
    
    setTimeout(() => spark.remove(), 4000);
}

// ایجاد جرقه هر 180 میلی‌ثانیه
setInterval(createSpark, 180);