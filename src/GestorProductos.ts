class Producto {
	id: number;
	nombre: string;
	precio: number;
	stock: number;

	constructor(id: number, nombre: string, precio: number, stock: number) {
		this.id = id;
		this.nombre = nombre;
		this.precio = precio;
		this.stock = stock;
	}
}

class Inventario {
	private productos: Producto[] = [];

	agregarProducto(producto: Producto): void {
		this.productos.push(producto);
	}

	buscarPorNombre(nombre: string): Producto | undefined {
		for (let i = 0; i < this.productos.length; i++) {
			if (this.productos[i].nombre === nombre) {
				return this.productos[i];
			}
		}
		return undefined;
	}

	listarProductos(): void {
		console.log("Lista de productos:");
		for (let i = 0; i < this.productos.length; i++) {
			const p = this.productos[i];
			console.log(`ID: ${p.id} | Nombre: ${p.nombre} | Precio: $${p.precio} | Stock: ${p.stock}`);
		}
	}

	valorTotalInventario(): number {
		let total = 0;
		for (let i = 0; i < this.productos.length; i++) {
			total += this.productos[i].precio * this.productos[i].stock;
		}
		return total;
	}
}


const inventario = new Inventario();

inventario.agregarProducto(new Producto(1, "Mouse", 50, 10));
inventario.agregarProducto(new Producto(2, "Teclado", 80, 5));
inventario.agregarProducto(new Producto(3, "Monitor", 600, 2));

inventario.listarProductos();

const encontrado = inventario.buscarPorNombre("Teclado");
console.log("Resultado búsqueda:", encontrado);

const total = inventario.valorTotalInventario();
console.log("Valor total del inventario:", total);
