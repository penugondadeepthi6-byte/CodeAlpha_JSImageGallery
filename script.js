document.addEventListener('DOMContentLoaded', () => {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const closeBtn = document.getElementById('closeBtn');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const captionTitle = document.getElementById('captionTitle');
    const captionCategory = document.getElementById('captionCategory');

    let currentIndex = 0;
    let visibleItems = [...galleryItems];

    // --- Filtering Logic ---
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            // Filter items
            visibleItems = [];
            galleryItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    item.classList.remove('hide');
                    item.classList.add('fade-in');
                    visibleItems.push(item);
                    
                    // Reset animation class after it finishes
                    setTimeout(() => {
                        item.classList.remove('fade-in');
                    }, 500);
                } else {
                    item.classList.add('hide');
                }
            });
        });
    });

    // --- Lightbox Logic ---
    const openLightbox = (index) => {
        currentIndex = index;
        const item = visibleItems[currentIndex];
        const img = item.querySelector('img');
        const title = item.querySelector('.overlay p').textContent;
        const category = item.querySelector('.overlay span').textContent;

        lightboxImg.src = img.src;
        captionTitle.textContent = title;
        captionCategory.textContent = category;
        
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent scrolling
    };

    const closeLightbox = () => {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    };

    const nextImage = () => {
        currentIndex = (currentIndex + 1) % visibleItems.length;
        updateLightboxContent();
    };

    const prevImage = () => {
        currentIndex = (currentIndex - 1 + visibleItems.length) % visibleItems.length;
        updateLightboxContent();
    };

    const updateLightboxContent = () => {
        const item = visibleItems[currentIndex];
        const img = item.querySelector('img');
        const title = item.querySelector('.overlay p').textContent;
        const category = item.querySelector('.overlay span').textContent;

        // Smooth transition effect for content
        lightboxImg.style.opacity = '0';
        setTimeout(() => {
            lightboxImg.src = img.src;
            captionTitle.textContent = title;
            captionCategory.textContent = category;
            lightboxImg.style.opacity = '1';
        }, 200);
    };

    // Event Listeners for Items
    galleryItems.forEach((item) => {
        item.addEventListener('click', () => {
            const index = visibleItems.indexOf(item);
            if (index !== -1) {
                openLightbox(index);
            }
        });
    });

    // Control Listeners
    closeBtn.addEventListener('click', closeLightbox);
    nextBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        nextImage();
    });
    prevBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        prevImage();
    });

    // Close on background click
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Keyboard Navigation
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;

        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') nextImage();
        if (e.key === 'ArrowLeft') prevImage();
    });
});
