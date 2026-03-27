/**
 * Variante 02: Persistencia en localStorage
 * Los datos se mantienen aún después de cerrar el navegador.
 */

const STORAGE_KEY = 'pendientes_pago_v2';

export const getAll = async () => {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
};

export const saveAll = async (items) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    return true;
};

export const add = async (item) => {
    const items = await getAll();
    items.push(item);
    await saveAll(items);
    return item;
};

export const update = async (id, updatedItem) => {
    const items = await getAll();
    const index = items.findIndex(p => p.id === id);
    if (index !== -1) {
        items[index] = { ...items[index], ...updatedItem };
        await saveAll(items);
        return items[index];
    }
    throw new Error('Elemento no encontrado');
};

export const remove = async (id) => {
    let items = await getAll();
    items = items.filter(p => p.id !== id);
    await saveAll(items);
    return true;
};

export const togglePaid = async (id) => {
    const items = await getAll();
    const index = items.findIndex(p => p.id === id);
    if (index !== -1) {
        items[index].pagado = !items[index].pagado;
        await saveAll(items);
        return items[index];
    }
    throw new Error('Elemento no encontrado');
};
