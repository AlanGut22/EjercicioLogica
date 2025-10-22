class Calculadora {

	sumar(a: number, b: number): number {
		return a + b;
	}

	restar(a: number, b: number): number {
		return a - b;
	}

	multiplicar(a: number, b: number): number {
		return a * b;
	}

	dividir(a: number, b: number): number {
		if (b == 0) {
			console.log("Error: No se puede dividir entre cero.");
		}
		return a / b;
	}

	calcular(operacion: string, a: number, b: number) {
		switch (operacion) {
			case "sumar":
				return this.sumar(a, b);
			case "restar":
				return this.restar(a, b);
			case "multiplicar":
				return this.multiplicar(a, b);
			case "dividir":
				return this.dividir(a, b);
		}
	}
}

const calculadora = new Calculadora();

const operacion = "dividir";
const num1 = 5;
const num2 = 3;

const resultado = calculadora.calcular(operacion, num1, num2);

console.log(`Operación: ${operacion}`);
console.log(`Entrada: ${num1} y ${num2}`);
console.log(`Resultado: ${resultado}`);