import 'package:flutter/material.dart';
import 'package:flutter_localizations/flutter_localizations.dart';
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
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        useMaterial3: true,
        colorScheme: ColorScheme.fromSeed(
          seedColor: Colors.deepOrangeAccent[700]!,
          primary: Colors.deepOrangeAccent[700],
        ),
        scaffoldBackgroundColor: Colors.deepOrangeAccent[700],
      ),
      localizationsDelegates: const [
        GlobalMaterialLocalizations.delegate,
        GlobalWidgetsLocalizations.delegate,
        GlobalCupertinoLocalizations.delegate,
      ],
      supportedLocales: const [
        Locale('en', 'US'),
        Locale('es', 'ES'),
      ],
      home: const RegistrationScreen(),
    );
  }
}
