import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:ceroox/main.dart';
import 'package:ceroox/registration_screen.dart';

void main() {
  testWidgets('Registration screen smoke test', (WidgetTester tester) async {
    // Build our app and trigger a frame.
    await tester.pumpWidget(const MyApp());

    // Verify that RegistrationScreen is shown.
    expect(find.byType(RegistrationScreen), findsOneWidget);

    // Verify presence of "Registro" text.
    expect(find.text('Registro'), findsOneWidget);

    // Verify presence of input fields.
    expect(find.text('Nombre Completo'), findsOneWidget);
    expect(find.text('Correo Electrónico'), findsOneWidget);
    expect(find.text('Contraseña'), findsOneWidget);

    // Verify presence of "Registrarse" button.
    expect(find.text('Registrarse'), findsOneWidget);
  });
}
