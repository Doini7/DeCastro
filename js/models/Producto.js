import {
    CONFIG,
    ErrorValidacion,
    PATRON_SKU,
    exigirEnteroNoNegativo,
    exigirEnteroPositivo,
    exigirNumeroNoNegativo,
    exigirTexto,
    formatearMoneda
} from '../utils/validations.js';
import { redondear } from '../utils/numeros.js';

export class Producto {
    #sku; #nombre; #precio; #stock;
    constructor({ sku, nombre, precio, stock = 0 }) {
    
        // Comprobar PATRON_SKU.test(sku) y guardar #sku.
        if (typeof sku !== 'string'||!PATRON_SKU.test(sku)) {
        throw new ErrorValidacion('sku', "El SKU debe tener un formato AAA-0000");
        }

        // Validar stock y guardar #stock.
        exigirEnteroNoNegativo('stock', stock);

        // Asignar this.nombre y this.precio para pasar por los setters.
        this.#sku = sku;
        this.nombre = nombre;
        this.precio = precio;
        this.#stock = stock;
    }

    get sku() { return this.#sku; }
    get nombre() { return this.#nombre; }
    get precio() { return this.#precio; }
    get stock() { return this.#stock; }

    // Validar con exigirTexto y guardar valor.trim().
    set nombre(valor) {
        exigirTexto('nombre', valor)
        this.#nombre = valor.trim();
    }

    // Validar ANTES de guardar.
    set precio(valor) {
        exigirNumeroNoNegativo('precio', valor);
        this.#precio = valor;
    }

    // Devolver booleano comparando cantidad y #stock.
    hayStock(cantidad = 1) {
        return cantidad <= this.#stock
    }

    // Validar entero positivo y aumentar #stock.
    reponer(cantidad) {
        exigirEnteroPositivo('cantidad', cantidad)
        this.#stock += cantidad;
    }

    // Validar; si no hay stock, ErrorValidacion('stock', mensaje); si hay, restar.
    retirar(cantidad) {
        exigirEnteroPositivo('cantidad', cantidad)
        if(!this.hayStock(cantidad)) throw new ErrorValidacion('stock', "Stock insuficiente")    
        this.#stock -= cantidad;
    }

    // Redondear(precio * (1 + CONFIG.iva)).
    precioConIVA() {
        return redondear(this.#precio * (1 + CONFIG.iva))
    }

    // Devolver texto con nombre, sku y formatearMoneda(this.precioConIVA()).
    resumen() {
        return `${this.#nombre}(${this.#sku}) ${formatearMoneda(this.precioConIVA())}`
    }

    // Devolver objeto literal con sku, nombre, precio y stock.
    toJSON() {
        return {
        sku: this.#sku,
        nombre: this.#nombre,
        precio: this.#precio,
        stock: this.#stock
        }
    }
}