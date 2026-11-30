import { ErrorValidacion } from '../utils/validations.js';
import { Producto } from '../models/producto.js';
import { ProductoRebajado } from '../models/productoRebajado.js';

export function crearProducto(registroApi) {
    // Validar que sea objeto no null.
    if(typeof registroApi !== 'object' || registroApi === null) {
            throw new ErrorValidacion("registroApi", "Registro no válido");
    }
    // Mapear name->nombre, price->precio, discount->descuento.
    const {
        sku,
        name: nombre,
        price: precio,
        stock,
        discount: descuento
        } = registroApi;

    // Devolver Producto o ProductoRebajado según exista discount.
    return 'discount' in registroApi
        ? new ProductoRebajado({ sku, nombre, precio, stock, descuento })
        : new Producto({ sku, nombre, precio, stock });
}

export function construirCatalogo(registrosApi) {
    const validos = [];
    const rechazados = [];
    const skusVistos = new Set();
    // Recorrer con forEach((registro, indice) => {...}).
    //try/catch DENTRO; crearProducto, detectar duplicados, guardar válido.
    // Si ErrorValidacion, push {indice, sku, motivo}; si otro error, throw error.
    registrosApi.forEach((registro, indice) => {
        try {
        const producto = crearProducto(registro);

        if (skusVistos.has(producto.sku)) {
            throw new ErrorValidacion("sku", "SKU duplicado");
        }

        skusVistos.add(producto.sku);
        validos.push(producto);
        } catch (error) {
            if (error instanceof ErrorValidacion) {
                rechazados.push({
                    indice,
                    sku: registro?.sku ?? "(sin sku)",
                    motivo: error.message
                });
            } else {
                throw error;
            }
            }
    });

    return { validos, rechazados };
}
