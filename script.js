// البحث عن كل أزرار الطلب السريع في بطاقات المنيو المحدثة
const orderButtons = document.querySelectorAll('.order-item-btn');

orderButtons.forEach(button => {
    button.addEventListener('click', function() {
        // الوصول للعناصر النصية بدقة داخل الهيكل الجديد للبطاقة
        const cardInfo = this.parentElement;
        const itemName = cardInfo.querySelector('h3').innerText;
        const itemPrice = cardInfo.querySelector('.badge-price').innerText;
        
        // رسالة الواتساب الاحترافية والمخصصة بوصف نوع الطبق تلقائياً بالإنجليزية
        const message = `Hello Zayd Food, I would like to order: *${itemName}* (${itemPrice}). Could you please confirm my order?`;
        
        // فتح الواتساب تلقائياً في نافذة جديدة
        const whatsappUrl = `https://wa.me/212600000000?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    });
});
