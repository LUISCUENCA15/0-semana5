// Elementos del DOM
const imageUrlInput = document.getElementById('imageUrl');
const addBtn = document.getElementById('addBtn');
const deleteBtn = document.getElementById('deleteBtn');
const status = document.getElementById('status');
const galeriaContainer = document.getElementById('galeriaContainer');

// Variables globales
let imagenSeleccionada = null;

// Event Listeners
addBtn.addEventListener('click', agregarImagen);
imageUrlInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') agregarImagen();
});
deleteBtn.addEventListener('click', eliminarImagenSeleccionada);

// Función principal: Agregar imagen
function agregarImagen() {
    const url = imageUrlInput.value.trim();
    
    // Validar URL
    if (!url) {
        alert('⚠️ Ingresa una URL válida de imagen');
        return;
    }
    
    if (!esUrlImagenValida(url)) {
        alert('⚠️ URL no parece ser una imagen válida');
        return;
    }
    
    // Crear elemento imagen
    const imagenItem = document.createElement('div');
    imagenItem.className = 'imagen-item';
    imagenItem.dataset.url = url;
    
    const img = document.createElement('img');
    img.src = url;
    img.alt = 'Imagen agregada';
    img.loading = 'lazy';
    
    // Event listener para seleccionar imagen
    img.addEventListener('click', seleccionarImagen);
    
    imagenItem.appendChild(img);
    galeriaContainer.appendChild(imagenItem);
    
    // Limpiar input y actualizar UI
    imageUrlInput.value = '';
    imageUrlInput.focus();
    actualizarControles();
    
    // Animación
    setTimeout(() => imagenItem.style.animationDelay = '0s', 100);
}

// Función seleccionar imagen
function seleccionarImagen(e) {
    // Deseleccionar todas
    document.querySelectorAll('.imagen-item').forEach(item => {
        item.classList.remove('seleccionada');
    });
    
    // Seleccionar esta
    e.currentTarget.parentElement.classList.add('seleccionada');
    imagenSeleccionada = e.currentTarget.parentElement;
    
    actualizarControles();
}

// Función eliminar imagen seleccionada
function eliminarImagenSeleccionada() {
    if (!imagenSeleccionada) return;
    
    // Animación salida
    imagenSeleccionada.style.animation = 'fadeOut 0.3s ease forwards';
    
    setTimeout(() => {
        galeriaContainer.removeChild(imagenSeleccionada);
        imagenSeleccionada = null;
        actualizarControles();
    }, 300);
}

// Actualizar controles UI
function actualizarControles() {
    if (imagenSeleccionada) {
        deleteBtn.disabled = false;
        status.textContent = '✅ Imagen seleccionada. Haz clic en Eliminar';
        status.style.color = '#28a745';
    } else {
        deleteBtn.disabled = true;
        status.textContent = 'Selecciona una imagen para eliminar';
        status.style.color = '#666';
    }
}

// Validar si es URL de imagen
function esUrlImagenValida(url) {
    return url.match(/\.(jpg|jpeg|png|gif|webp|bmp)$/i) !== null ||
           url.includes('imgur.com') || 
           url.includes('i.imgur.com') ||
           url.includes('pbs.twimg.com') ||
           url.includes('uea.edu.ec');
}

// 🎓 IMÁGENES UNIVERSIDAD ESTATAL AMAZÓNICA (UEA)
window.addEventListener('load', function() {
    const imagenesEjemplo = [
        'https://www.uea.edu.ec/wp-content/uploads/2023/01/uea_logo.png',
        'https://www.uea.edu.ec/wp-content/uploads/2021/10/edificio-central.jpg',
        'https://www.uea.edu.ec/siad2/wp-content/uploads/sites/2/2023/01/logo-uea-siad.png'
    ];
    
    imagenesEjemplo.forEach((url, index) => {
        setTimeout(() => {
            imageUrlInput.value = url;
            agregarImagen();
        }, 800 + (index * 600));
    });
});
