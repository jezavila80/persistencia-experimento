import { API_BASE_URL } from './api-config.js';

/**
 * Variante 05: Persistencia en API Backend (REST + MySQL)
 * Los datos se envían y recuperan desde un servidor web backend desarrollado en Java Spring Boot.
 */

export const getAll = async () => {
    const response = await fetch(API_BASE_URL);
    if (!response.ok) {
        throw new Error(`Error ${response.status}: Error al obtener los pagos`);
    }
    return await response.json();
};

export const getById = async (id) => {
    const response = await fetch(`${API_BASE_URL}/${id}`);
    if (!response.ok) {
        throw new Error(`Error ${response.status}: Error al obtener el pago`);
    }
    return await response.json();
};

export const saveAll = async (items) => {
    // Para una API REST típicamente no se guarda toda la lista de golpe en un solo endpoint 
    // al menos que la API ofrezca un endpoint bulk. 
    // Como esta es una API REST tradicional, documentamos que no se usa en esta variante.
    console.warn("saveAll() no tiene implementación masiva en esta variante API REST.");
    return false;
};

export const add = async (item) => {
    const response = await fetch(API_BASE_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        // item podría tener un id temporal generado por frontend, el backend debe ignorarlo
        // y generar su propio ID UUID o string
        body: JSON.stringify(item)
    });
    
    if (!response.ok) {
        throw new Error(`Error ${response.status}: Error al crear el pago`);
    }
    return await response.json();
};

export const update = async (id, updatedItem) => {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(updatedItem)
    });
    
    if (!response.ok) {
        throw new Error(`Error ${response.status}: Error al actualizar el pago`);
    }
    return await response.json();
};

export const remove = async (id) => {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'DELETE'
    });
    
    if (!response.ok) {
        throw new Error(`Error ${response.status}: Error al eliminar el pago`);
    }
    return true;
};

export const togglePaid = async (id) => {
    const response = await fetch(`${API_BASE_URL}/${id}/toggle`, {
        method: 'PATCH'
    });
    
    if (!response.ok) {
        throw new Error(`Error ${response.status}: Error al cambiar el estado de pago`);
    }
    return await response.json();
};
