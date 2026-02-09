const params = new URLSearchParams(window.location.search);
const id = params.get('id');

async function cargarDatosProducto() {
    if (!id) return;

    try {
        const res = await fetch(`https://dummyjson.com/products/${id}`);
        const p = await res.json();
        
        document.getElementById('edit-title').value = p.title;
        document.getElementById('edit-price').value = p.price;
        document.getElementById('edit-category').value = p.category;
        document.getElementById('edit-desc').value = p.description;
    } catch (error) {
        console.error("Error al cargar el producto", error);
    }
}

document.getElementById('form-editar').onsubmit = async (e) => {
    e.preventDefault();
    
    const datosActualizados = {
        title: document.getElementById('edit-title').value,
        price: parseFloat(document.getElementById('edit-price').value)
    };

    const res = await fetch(`https://dummyjson.com/products/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datosActualizados)
    });

    if(res.ok) {
        alert("¡Cambios actualizados con éxito!");
        location.href = 'index.html'; 
    }
};

cargarDatosProducto();