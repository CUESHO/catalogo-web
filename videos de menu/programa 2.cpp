#include <iostream>

using namespace std;

int main() {
    int vector[10];
    int numeroABuscar;
    bool encontrado = false;

    cout << "--- Llena el vector con 10 números ---" << endl;
    for (int i = 0; i < 10; ++i) {
        cout << "Posición [" << i << "]: ";
        cin >> vector[i];
    }

    cout << "\nIngresa el número que deseas buscar en el vector: ";
    cin >> numeroABuscar;

    // Recorremos el vector para buscar coincidencias
    for (int i = 0; i < 10; ++i) {
        if (vector[i] == numeroABuscar) {
            encontrado = true;
            break; // Rompemos el ciclo si ya lo encontramos para ser más eficientes
        }
    }

    cout << "\n--- Resultados ---" << endl;
    if (encontrado) {
        cout << "El número " << numeroABuscar << " SÍ está dentro del vector." << endl;
    } else {
        cout << "El número " << numeroABuscar << " NO está dentro del vector." << endl;
    }

    return 0;
}