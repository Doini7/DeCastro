// PASO 2 · Producto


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
    return `${super.resumen()} [-${this.#descuento * 100} %]`;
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

    return redondear(total)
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
