/**
 * Variante 01: Persistencia en Memoria (Arreglo JavaScript)
 * Los datos se pierden al recargar la página.
 */

let memoryStore = [];

export const getAll = async () => {
    // Retornamos una copia para evitar mutaciones directas
    return [...memoryStore];
};

export const saveAll = async (items) => {
    memoryStore = [...items];
    return true;
};

export const add = async (item) => {
    memoryStore.push(item);
    return item;
};

export const update = async (id, updatedItem) => {
    const index = memoryStore.findIndex(p => p.id === id);
    if (index !== -1) {
        memoryStore[index] = { ...memoryStore[index], ...updatedItem };
        return memoryStore[index];
    }
    throw new Error('Elemento no encontrado');
};

export const remove = async (id) => {
    memoryStore = memoryStore.filter(p => p.id !== id);
    return true;
};


export const togglePaid = async (id) => {
    const index = memoryStore.findIndex(p => p.id === id);
    if (index !== -1) {
        memoryStore[index].pagado = !memoryStore[index].pagado;
        return memoryStore[index];
    }
    throw new Error('Elemento no encontrado');
};
