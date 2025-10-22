interface Usuario {
	id: number;
	nombre: string;
	correo: string;
	activo: boolean
}

class UsuarioService {
	public usuarios: Usuario[] = [];

	public crear(usuario: Usuario): void {
		this.usuarios.push(usuario);
	}

	desactivar(id: number): void {
		for (let i = 0; i < this.usuarios.length; i++) {
			if (this.usuarios[i].id == id) {
				this.usuarios[i].activo = false;
				break;
			}
		}
	}

	listarActivos(): Usuario[] {
		const listaActivos: Usuario[] = [];

		for (let i = 0; i < this.usuarios.length; i++) {
			if (this.usuarios[i].activo == true) {
				listaActivos.push(this.usuarios[i]);
			}
		}
		return listaActivos;
	}
}

const servicio = new UsuarioService();

servicio.crear({ id: 1, nombre: "Pedro", correo: "pedro@mail.com", activo: true });
servicio.crear({ id: 2, nombre: "Maria", correo: "maria@mail.com", activo: true });
servicio.crear({ id: 3, nombre: "Marcos", correo: "marcos@mail.com", activo: true });

servicio.desactivar(2);

const activos = servicio.listarActivos();
console.log("Usuarios activos:", activos);
