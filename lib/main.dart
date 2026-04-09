import 'package:flutter/material.dart';
import 'registration_screen.dart';

void main() {
  runApp(const CerooxApp());
}

class CerooxApp extends StatelessWidget {
  const CerooxApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Ceroox',
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: Colors.deepOrangeAccent),
        useMaterial3: true,
      ),
      home: const RegistrationScreen(),
    );
  }
}
