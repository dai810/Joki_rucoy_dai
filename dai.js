        // *** HARAP GANTI NOMOR WA INI ***
        const whatsappNumber = "6283826518736"; // Ganti dengan nomor WhatsApp Joki DAI Store
        const defaultMessage = "Halo JOKI DAI Store, saya mau order layanan joki berikut:";

        // 1. FUNGSI KLIK KOTAK (Menampilkan/Menyembunyikan Menu)
        document.querySelectorAll('.product-box').forEach(box => {
            const title = box.querySelector('.box-title');
            if (title) {
                // Tambahkan event listener ke judul
                title.addEventListener('click', function() {
                    // Toggle class 'open' untuk membuka/menutup kotak
                    box.classList.toggle('open');
                });
            }
        });

        // 2. FUNGSI KLIK TOMBOL ORDER (Mengarah ke WA dengan Pesan Otomatis)
        document.querySelectorAll('.order-btn').forEach(button => {
            button.addEventListener('click', function() {
                // Ambil data dari tombol
                const product = this.getAttribute('data-product');
                const price = this.getAttribute('data-price');
                
                // Buat pesan WhatsApp otomatis
                const orderMessage = `\n\n- Produk: ${product}\n- Harga: ${price}\n\nMohon diproses, terima kasih.`;
                
                // Gabungkan pesan, dan URL-encode agar aman di URL
                const finalMessage = encodeURIComponent(defaultMessage + orderMessage);
                
                // Buat link WhatsApp
                const waLink = `https://wa.me/${whatsappNumber}?text=${finalMessage}`;
                
                // Arahkan ke WhatsApp
                window.open(waLink, '_blank');
            });
        });