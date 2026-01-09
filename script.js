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
    
    if (!url) {
        alert('⚠️ Ingresa una URL de imagen');
        return;
    }
    
    // Crear elemento imagen (SIN validación estricta)
    const imagenItem = document.createElement('div');
    imagenItem.className = 'imagen-item';
    imagenItem.dataset.url = url;
    
    const img = document.createElement('img');
    img.src = url;
    img.alt = 'Imagen agregada';
    img.loading = 'lazy';
    
    // Event listener para seleccionar imagen
    img.addEventListener('click', seleccionarImagen);
    
    // Evento para detectar error de carga
    img.addEventListener('error', function() {
        img.src = 'https://via.placeholder.com/300x200/cccccc/666666?text=❌+Imagen+no+disponible';
    });
    
    imagenItem.appendChild(img);
    galeriaContainer.appendChild(imagenItem);
    
    // Limpiar input
    imageUrlInput.value = '';
    imageUrlInput.focus();
    actualizarControles();
}

// Función seleccionar imagen
function seleccionarImagen(e) {
    document.querySelectorAll('.imagen-item').forEach(item => {
        item.classList.remove('seleccionada');
    });
    
    e.currentTarget.parentElement.classList.add('seleccionada');
    imagenSeleccionada = e.currentTarget.parentElement;
    actualizarControles();
}

// Función eliminar imagen seleccionada
function eliminarImagenSeleccionada() {
    if (!imagenSeleccionada) return;
    
    galeriaContainer.removeChild(imagenSeleccionada);
    imagenSeleccionada = null;
    actualizarControles();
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

// 🎨 IMÁGENES DE EJEMPLO QUE SÍ FUNCIONAN
window.addEventListener('load', function() {
    const imagenesEjemplo = [
        'https://picsum.photos/300/200?random=1',
        'https://picsum.photos/300/200?random=2',
        'https://picsum.photos/300/200?random=3',
        'https://picsum.photos/300/200?random=4'
    ];
    
    imagenesEjemplo.forEach((url, index) => {
        setTimeout(() => {
            imageUrlInput.value = url;
            agregarImagen();
        }, 500 + (index * 400));
    });
});
