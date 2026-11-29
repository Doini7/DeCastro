import { Producto } from './Producto.js';
import { CONFIG, ErrorValidacion } from '../utils/validations.js';
import { redondear } from '../utils/numeros.js';

export class ProductoRebajado extends Producto {
    #descuento;

    constructor(datos) {
        super(datos);

        const {descuento} = datos

        // Validar descuento > 0 y <= CONFIG.descuentoMaximo, finito; guardar #descuento.
        if(typeof descuento !== 'number' || !Number.isFinite(descuento) || descuento > CONFIG.descuentoMaximo || descuento <= 0) {
            throw new ErrorValidacion("descuento", "El descuento no es valido")
        }

        this.#descuento = descuento;
    }

    get descuento() { return this.#descuento; }

    precioConIVA() {
        return redondear(super.precioConIVA() * (1 - this.#descuento));
    }

    resumen() {
        return `${super.resumen()} [-${this.#descuento * 100} %]`;
    }

    toJSON() {
        return {
            ...super.toJSON(),
            descuento: this.#descuento
        };
    }
}
