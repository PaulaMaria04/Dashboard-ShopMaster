let skip = 0;
const limit = 10;

async function cargarCategorias() {
    const res = await fetch('https://dummyjson.com/products/category-list');
    const cats = await res.json();
    const select = document.getElementById('select-categoria');
    cats.forEach(c => {
        const opt = document.createElement('option');
        opt.value = c; opt.textContent = c;
        select.appendChild(opt);
    });
}

async function cargarProductos() {
    let url = `https://dummyjson.com/products?limit=${limit}&skip=${skip}`;
    const busqueda = document.getElementById('input-busqueda').value;
    const cat = document.getElementById('select-categoria').value;
    const orden = document.getElementById('select-orden').value;

    if (busqueda) url = `https://dummyjson.com/products/search?q=${busqueda}&limit=${limit}&skip=${skip}`;
    else if (cat) url = `https://dummyjson.com/products/category/${cat}?limit=${limit}&skip=${skip}`;

    if (orden) {
        const [sortBy, order] = orden.split('-');
        url += `&sortBy=${sortBy}&order=${order}`;
    }

    const res = await fetch(url);
    const data = await res.json();
    renderTabla(data.products);
    actualizarPaginacion(data.total);
}

function renderTabla(productos) {
    const tabla = document.getElementById('cuerpo-tabla');
    tabla.innerHTML = '';
    productos.forEach(p => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${p.id}</td>
            <td><img src="${p.thumbnail}" width="40"></td>
            <td>${p.title}</td>
            <td>${p.category}</td>
            <td>$${p.price}</td>
            <td>
                <button onclick="location.href='editar.html?id=${p.id}'">✏️</button>
                <button onclick="eliminarProducto(${p.id})">🗑️</button>
            </td>
        `;
        tabla.appendChild(tr);
    });
}

function eliminarProducto(id) {
    if (confirm("¿Eliminar producto?")) {
        fetch(`https://dummyjson.com/products/${id}`, { method: 'DELETE' })
            .then(() => alert("Producto eliminado con éxito"));
    }
}

function actualizarPaginacion(total) {
    document.getElementById('page-info').textContent = `Página ${(skip/limit)+1}`;
    document.getElementById('btn-ant').disabled = skip === 0;
    document.getElementById('btn-sig').disabled = (skip + limit) >= total;
}

document.getElementById('btn-sig').onclick = () => { skip += limit; cargarProductos(); };
document.getElementById('btn-ant').onclick = () => { skip -= limit; cargarProductos(); };
document.getElementById('select-categoria').onchange = () => { skip = 0; cargarProductos(); };
document.getElementById('select-orden').onchange = () => cargarProductos();
document.getElementById('input-busqueda').onkeypress = (e) => { if(e.key === 'Enter') cargarProductos(); };

cargarCategorias();
cargarProductos();