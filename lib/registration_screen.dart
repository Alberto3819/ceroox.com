import 'package:flutter/material.dart';

class RegistrationScreen extends StatelessWidget {
  const RegistrationScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.deepOrangeAccent[700],
      body: Center(
        child: Container(
          constraints: const BoxConstraints(maxWidth: 500),
          padding: const EdgeInsets.all(24.0),
          child: SingleChildScrollView(
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                // Circular logo container
                Container(
                  width: 100,
                  height: 100,
                  decoration: const BoxDecoration(
                    color: Colors.white,
                    shape: BoxShape.circle,
                  ),
                  child: const Center(
                    child: Icon(
                      Icons.person_add,
                      size: 50,
                      color: Colors.deepOrangeAccent,
                    ),
                  ),
                ),
                const SizedBox(height: 32),
                const Text(
                  'Registro de Usuario',
                  style: TextStyle(
                    color: Colors.white,
                    fontSize: 24,
                    fontWeight: FontWeight.bold,
                  ),
                ),
                const SizedBox(height: 32),
                _buildTextField(label: 'Nombre completo'),
                const SizedBox(height: 16),
                _buildTextField(label: 'Fecha de nacimiento'),
                const SizedBox(height: 16),
                _buildTextField(label: 'País de residencia'),
                const SizedBox(height: 16),
                _buildTextField(label: 'Número de móvil (con código de área)'),
                const SizedBox(height: 16),
                _buildTextField(label: 'Correo electrónico'),
                const SizedBox(height: 16),
                _buildTextField(label: 'Contraseña', obscureText: true),
                const SizedBox(height: 32),
                ElevatedButton(
                  onPressed: () {
                    // Acción de registro
                  },
                  style: ElevatedButton.styleFrom(
                    foregroundColor: Colors.deepOrangeAccent[700],
                    backgroundColor: Colors.white,
                    minimumSize: const Size(double.infinity, 50),
                  ),
                  child: const Text('Registrarse'),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }

  Widget _buildTextField({required String label, bool obscureText = false}) {
    return TextField(
      obscureText: obscureText,
      decoration: InputDecoration(
        labelText: label,
        labelStyle: const TextStyle(color: Colors.white),
        enabledBorder: const OutlineInputBorder(
          borderSide: BorderSide(color: Colors.white),
        ),
        focusedBorder: const OutlineInputBorder(
          borderSide: BorderSide(color: Colors.white, width: 2.0),
        ),
      ),
      style: const TextStyle(color: Colors.white),
    );
  }
}
