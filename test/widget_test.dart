import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:ceroox/main.dart';
import 'package:ceroox/registration_screen.dart';

void main() {
  testWidgets('Registration screen smoke test', (WidgetTester tester) async {
    // Build our app and trigger a frame.
    await tester.pumpWidget(const MyApp());

    // Verify that RegistrationScreen is the home.
    expect(find.byType(RegistrationScreen), findsOneWidget);

    // Verify basic fields are present.
    expect(find.text('Registro'), findsOneWidget);
    expect(find.text('Nombres y apellidos'), findsOneWidget);
    expect(find.text('Fecha de nacimiento'), findsOneWidget);
    expect(find.text('País donde reside'), findsOneWidget);
    expect(find.text('Correo electrónico'), findsOneWidget);
    expect(find.text('Contraseña'), findsOneWidget);
  });
}
