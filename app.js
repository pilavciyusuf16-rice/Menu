
        let cart = [];

        // Sepete Ekleme Fonksiyonu
        function addToCart(itemName, itemPrice) {
            if (!Number.isFinite(itemPrice) || itemPrice <= 0) return;
            let existingItem = cart.find(item => item.name === itemName);
            
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({ name: itemName, price: itemPrice, quantity: 1 });
            }
            
            updateCartUI();
        }

        // Sepetten Çıkarma Fonksiyonu 
        function removeFromCart(itemName) {
            let existingItem = cart.find(item => item.name === itemName);
            
            if (existingItem) {
                if (existingItem.quantity > 1) {
                    existingItem.quantity -= 1; // Sayıyı 1 düşür
                } else {
                    cart = cart.filter(item => item.name !== itemName); // Tamamen sepetten sil
                }
            }
            
            updateCartUI();
        }

        // Arayüzü Güncelleme Fonksiyonu
        function updateCartUI() {
            const cartItemsList = document.getElementById('cart-items');
            const cartTotalSpan = document.getElementById('cart-total');
            const cartCountSpan = document.getElementById('cart-count');
            const floatingBtn = document.getElementById('cart-floating-btn');

            cartItemsList.innerHTML = ''; // Temizle
            
            let total = 0;
            let count = 0;

            cart.forEach((item) => {
                let itemTotal = item.price * item.quantity;
                total += itemTotal;
                count += item.quantity;

                let li = document.createElement('li');
                li.innerHTML = `
                    <span>${item.quantity}x ${item.name}</span> 
                    <div class="item-controls">
                        <span>${itemTotal}₺</span>
                        <button class="remove-btn" onclick="removeFromCart('${item.name}')">❌</button>
                    </div>
                `;
                cartItemsList.appendChild(li);
            });

            cartTotalSpan.innerText = total;
            cartCountSpan.innerText = count;

            if (count > 0) {
                floatingBtn.style.display = 'block';
            } else {
                floatingBtn.style.display = 'none';
                document.getElementById('cart-modal').style.display = 'none';
                floatingBtn.setAttribute('aria-expanded', 'false');
            }
        }

        function toggleCart() {
            const modal = document.getElementById('cart-modal');
            const isOpen = modal.style.display === 'block';
            document.getElementById('cart-floating-btn').setAttribute('aria-expanded', String(!isOpen));
            if (isOpen) {
                modal.style.display = 'none';
            } else {
                modal.style.display = 'block';
            }
        }

        function sendToWhatsApp() {
            if (cart.length === 0) return;

            let message = "Merhaba, yeni bir siparişim var:\n\n";
            let total = 0;

            cart.forEach(item => {
                let itemTotal = item.price * item.quantity;
                total += itemTotal;
                message += `▪ ${item.quantity} adet ${item.name} - ${itemTotal}₺\n`;
            });

            message += `\n*Genel Toplam: ${total}₺*\n\n`;
            message += "Adres ve diğer detayları buraya yazabilirsiniz...";

            const phoneNumber = "905425024388";
            const encodedMessage = encodeURIComponent(message);
            const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

            window.open(whatsappURL, '_blank', 'noopener,noreferrer');
        }
    