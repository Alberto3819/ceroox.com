import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:ceroox/main.dart';
import 'package:ceroox/registration_screen.dart';

void main() {
  testWidgets('Registration screen has all required fields', (WidgetTester tester) async {
    await tester.pumpWidget(const CerooxApp());

    expect(find.text('Registro Ceroox'), findsOneWidget);
    expect(find.text('Nombres y apellidos'), findsOneWidget);
    expect(find.text('Fecha de nacimiento'), findsOneWidget);
    expect(find.text('País donde reside'), findsOneWidget);
    expect(find.text('Número de celular'), findsOneWidget);
    expect(find.text('Correo electrónico'), findsOneWidget);
    expect(find.text('Contraseña'), findsOneWidget);
    expect(find.text('Registrarse'), findsOneWidget);
  });
}
