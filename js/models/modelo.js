/** MODELO · ALUMNADO · SOLO EDITAR ESTE ARCHIVO
 * Trabaja los TODO en orden. NO borres los export ni cambies los nombres.
 * Cuando una prueba falle, lee qué esperaba antes de pedir ayuda.
 */
import { crearFormateadorMoneda, redondear } from "../utils/numeros.js";

// PASO 1 · Configuración y validaciones
export const CONFIG = Object.freeze({ iva: 0.21, descuentoMaximo: 0.9, locale: "es-ES", moneda: "EUR" });
export const formatearMoneda = crearFormateadorMoneda(CONFIG.locale, CONFIG.moneda);
const PATRON_SKU = /^[A-Z]{3}-\d{4}$/;
export class ErrorValidacion extends Error {
  constructor(campo, mensaje) {
    super(mensaje);
    this.name = "ErrorValidacion";
    this.campo = campo;
  }
}
// Si no es string o tiene pocos caracteres tras trim(), lanzar ErrorValidacion(campo, mensaje).
function exigirTexto(campo, valor, longitudMinima = 2) {
  if (typeof valor !== 'string' || valor.trim().length < longitudMinima) {
    throw new ErrorValidacion(campo, `${campo} necesita ${longitudMinima}` );
  }
  
}

//  typeof number, Number.isFinite(valor) y valor >= 0.
function exigirNumeroNoNegativo(campo, valor) {
  if (typeof valor !== 'number'|| !Number.isFinite(valor) || valor < 0 ) {
    throw new ErrorValidacion(campo, `${campo} el valor deber ser un número >= 0`);
  }
}


// Number.isInteger(valor) y valor > 0.
function exigirEnteroPositivo(campo, valor) {
  if (!Number.isInteger(valor) || valor <= 0){
      throw new ErrorValidacion(campo, `${campo} debe ser entero > 0`);
  }
}

// Number.isInteger(valor) y valor >= 0.
function exigirEnteroNoNegativo(campo, valor) {
  if(!Number.isInteger(valor) || valor < 0) {
    throw new ErrorValidacion(campo, `${campo} debe ser entero >= 0`);
  }
    
}


// PASO 2 · Producto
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

// PASO 3 · Herencia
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
    return `${super.resumen()} - Descuento: ${this.#descuento  * 100 }%`
  }

  toJSON() {
    return {
        ...super.toJSON(),
        descuento: this.#descuento
    };
  }
}

// PASO 4 · Carrito
export class Carrito {
  #lineas = [];
  #buscarLinea(sku) {
    // Find sobre #lineas, comparando producto.sku.
    return this.#lineas.find(linea => linea.producto.sku === sku);
  }

  agregar(producto, cantidad = 1) {
    // Validar instanceof Producto y cantidad positiva.
    if (!(producto instanceof Producto)) {
        throw new ErrorValidacion("producto", "Producto no válido");
    }

    exigirEnteroPositivo("cantidad", cantidad);

    // Sumar cantidad existente, comprobar stock TOTAL, actualizar o push.
    const linea = this.#buscarLinea(producto.sku);

    const cantidadTotal = (linea ? linea.cantidad : 0) + cantidad;

    if (!producto.hayStock(cantidadTotal)) {
        throw new ErrorValidacion("stock", "Stock insuficiente");
    }

    linea ? linea.cantidad = cantidadTotal : this.#lineas.push({ producto, cantidad });
  }

  quitar(sku) {
    // findIndex y splice; si no existe, ErrorValidacion('sku', mensaje).
    const indice = this.#lineas.findIndex(linea => linea.producto.sku === sku);

    if (indice === -1) {
        throw new ErrorValidacion("sku", "Producto no encontrado");
    }

    this.#lineas.splice(indice, 1);
  }
  
  vaciar() {
    // Dejar #lineas vacío.
    this.#lineas = [];
  }

  get lineas() {
    // Copia del array Y de cada registro {producto, cantidad}.
    return this.#lineas.map(({ producto, cantidad }) => ({
        producto,
        cantidad
    }));
  }
  
  get unidades() {
    // Reduce sumando cantidades.
    return this.#lineas.reduce((acumulador, linea) => 
      acumulador + linea.cantidad, 0
    );
  }

  get total() {
    // Reduce con producto.precioConIVA() * cantidad y redondear.
    const total = this.#lineas.reduce((acumulador, linea) =>
      acumulador + linea.producto.precioConIVA() * linea.cantidad,0
    );

    return Math.round(total * 100) / 100;
  }

  resumen() {
    // Si vacío '(carrito vacío)'; si no, líneas y TOTAL.
    if (this.#lineas.length === 0) {
        return '(carrito vacío)';
    }

    const lineas = this.#lineas.map(linea =>
        `${linea.producto.resumen()} - Cantidad: ${linea.cantidad}`
    );

    return `${lineas.join('\n')} \n TOTAL: ${this.total}€`;
  }

  confirmarCompra() {
    // Si vacío, error; PASADA 1 comprobar todas las líneas.
    if (this.#lineas.length === 0) {
        throw new ErrorValidacion("carrito", "El carrito está vacío");
    }

    this.#lineas.forEach(({ producto, cantidad }) => {
        if (!producto.hayStock(cantidad)) {
            throw new ErrorValidacion("stock", "Stock insuficiente");
        }
    });
    
    // Guardar {unidades,total}; PASADA 2 retirar; vaciar y devolver resumen.
    const resumen = {
        unidades: this.unidades,
        total: this.total
    };

    this.#lineas.forEach(({ producto, cantidad }) => {
        producto.retirar(cantidad);
    });

    this.vaciar();

    return resumen;
  }
}

// PASO 5 · Datos API
export function crearProducto(registroApi) {
  
  // Validar que sea objeto no null.
  if (typeof registroApi !== 'object' || registroApi === null) {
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
