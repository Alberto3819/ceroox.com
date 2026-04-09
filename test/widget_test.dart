import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:ceroox/main.dart';
import 'package:ceroox/registration_screen.dart';

void main() {
  testWidgets('Registration screen has title and fields', (WidgetTester tester) async {
    // Build our app and trigger a frame.
    await tester.pumpWidget(const CerooxApp());

    // Verify that the registration screen is present.
    expect(find.text('Registro de Usuario'), findsOneWidget);
    expect(find.text('Nombre completo'), findsOneWidget);
    expect(find.text('Correo electrónico'), findsOneWidget);
    expect(find.byType(TextField), findsNWidgets(6));
    expect(find.byType(ElevatedButton), findsOneWidget);
  });
}
