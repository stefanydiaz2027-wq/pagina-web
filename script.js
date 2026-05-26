function openImageModal(element) {
    const imgSrc = element.querySelector('img').src;
    document.getElementById('modalImage').src = imgSrc;
    document.getElementById('imageModal').classList.remove('hidden');
    document.getElementById('imageModal').classList.add('flex');
}

function closeModal() {
    const modal = document.getElementById('imageModal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

// Cerrar con ESC
document.addEventListener('keydown', (e) => {
    if (e.key === "Escape") closeModal();
});