document.addEventListener('DOMContentLoaded', () => {
    // Modal Element တွေကို ယူမယ်
    const modal = document.getElementById('orderModal');
    const closeBtn = document.querySelector('.close-btn');
    const orderForm = document.getElementById('orderForm');
    let currentOrder = {};

    // Click Event အားလုံးကို တစ်နေရာတည်းက စစ်မယ် (Plus, Minus, Add to Cart)
    document.addEventListener('click', function (e) {
        
        // ၁။ Add to Cart ခလုတ် နှိပ်လိုက်လျှင်
        if (e.target.classList.contains('add-to-cart')) {
            const card = e.target.closest('.card');
            
            // Card ထဲက အချက်အလက်ယူမယ်
            currentOrder = {
                name: card.querySelector('h3').innerText,
                price: card.querySelector('p').innerText,
                qty: card.querySelector('.count').innerText
            };
            
            // Modal ထဲမှာ စာတွေ သွားဖြည့်မယ်
            document.getElementById('modalItemName').innerText = currentOrder.name;
            document.getElementById('modalQuantity').innerText = currentOrder.qty;
            
            // Modal ကို ဖွင့်မယ်
            modal.style.display = "block";
        }

        // ၂။ Plus ခလုတ် နှိပ်လိုက်လျှင်
        if (e.target.classList.contains('plus')) {
            const countSpan = e.target.parentElement.querySelector('.count');
            countSpan.innerText = parseInt(countSpan.innerText) + 1;
        }

        // ၃။ Minus ခလုတ် နှိပ်လိုက်လျှင်
        if (e.target.classList.contains('minus')) {
            const countSpan = e.target.parentElement.querySelector('.count');
            let count = parseInt(countSpan.innerText);
            if (count > 1) {
                countSpan.innerText = count - 1;
            }
        }
    });

    // ၄။ Modal ပိတ်ရန် (X ခလုတ် နှိပ်လျှင်)
    if (closeBtn) {
        closeBtn.onclick = () => {
            modal.style.display = "none";
        }
    }

    // ၅။ Modal အပြင်ဘက်ကို နှိပ်ရင် ပိတ်ပေးဖို့
    window.onclick = (event) => {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    };

    // ၆။ Form Submit လုပ်ပြီး CSV ထုတ်ရန်
    if (orderForm) {
        orderForm.onsubmit = (e) => {
            e.preventDefault();
            const type = document.getElementById('coffeeType').value;
            const phone = document.getElementById('userPhone').value;

            // CSV data တည်ဆောက်ခြင်း
            const csvContent = "Item,Type,Price,Quantity,Phone\n" 
                             + `${currentOrder.name},${type},${currentOrder.price},${currentOrder.qty},${phone}`;

            // Download လုပ်ရန် Link ဖန်တီးခြင်း
            const blob = new Blob([csvContent], { type: 'text/csv' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `Order_${currentOrder.name}.csv`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);

            alert("Order တင်ပြီးပါပြီ။ CSV ဖိုင်ကို သိမ်းထားပေးပါ။");
            modal.style.display = "none";
            orderForm.reset(); 
        };
    }
});