document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('crud-form');
    const input = document.getElementById('item-input');
    const indexInput = document.getElementById('item-index');
    const list = document.getElementById('item-list');
    const submitBtn = document.getElementById('btn-submit');

    let items = [];

    function renderList() {
        list.innerHTML = '';
        items.forEach((item, index) => {
            const li = document.createElement('li');
            li.className = 'item';
            li.innerHTML = `
                <span>${item}</span>
                <div class="item-actions">
                    <button class="btn btn-edit" onclick="editItem(${index})">Editar</button>
                    <button class="btn btn-delete" onclick="deleteItem(${index})">Eliminar</button>
                </div>
            `;
            list.appendChild(li);
        });
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const value = input.value.trim();
        const editIdx = indexInput.value;

        if (value === '') return;

        if (editIdx === '') {
            items.push(value);
        } else {
            items[editIdx] = value;
            indexInput.value = '';
            submitBtn.textContent = 'Guardar';
            submitBtn.className = 'btn btn-add';
        }

        input.value = '';
        renderList();
    });

    window.editItem = (index) => {
        input.value = items[index];
        indexInput.value = index;
        submitBtn.textContent = 'Actualizar';
        submitBtn.className = 'btn btn-edit';
        input.focus();
    };

    window.deleteItem = (index) => {
        items.splice(index, 1);
        renderList();
    };
});