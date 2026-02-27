document.addEventListener('DOMContentLoaded', function () {
    // Set animation untuk tab saat konten berubah
    const tabs = document.querySelectorAll('.nav-link');
    tabs.forEach(tab => {
        tab.addEventListener('click', function () {
            // Hapus animasi slideIn dari semua tab-content
            const tabContents = document.querySelectorAll('.tab-pane');
            tabContents.forEach(content => {
                content.style.animation = 'none';
                // Force reflow untuk reset animasi
                content.offsetHeight;
                content.style.animation = 'slideInUp 0.5s ease-in-out';
            });
        });
    });
});
