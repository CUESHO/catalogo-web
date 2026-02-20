#include <iostream>

using namespace std;

int main() {
    int numeros[10];
    int sumaPares = 0;
    int contadorPares = 0;

    cout << "--- Ingresa 10 números ---" << endl;
    for (int i = 0; i < 10; ++i) {
        cout << "Número " << i + 1 << ": ";
        cin >> numeros[i];

        // Verificamos si el número es par
        if (numeros[i] % 2 == 0) {
            sumaPares += numeros[i];
            contadorPares++;
        }
    }

    cout << "\n--- Resultados ---" << endl;
    // Nos aseguramos de que haya al menos un número par para evitar dividir entre cero
    if (contadorPares > 0) {
        // Convertimos a double para obtener un promedio exacto con decimales
        double promedio = static_cast<double>(sumaPares) / contadorPares;
        cout << "El promedio de los números pares ingresados es: " << promedio << endl;
    } else {
        cout << "No se ingresaron números pares, por lo tanto no hay promedio." << endl;
    }

    return 0;
}