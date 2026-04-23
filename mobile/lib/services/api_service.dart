import 'dart:convert';
import 'package:http/http.dart' as http;

class ApiService {
  static const String baseUrl = 'http://10.0.2.2:3000/api';

  Future<Map<String, dynamic>> login(String login, String password) async {
    final response = await http.post(
      Uri.parse('$baseUrl/auth/login'),
      headers: {'Content-Type': 'application/json'},
      body: jsonEncode({'login': login, 'password': password}),
    );

    if (response.statusCode >= 400) {
      throw Exception('Falha ao autenticar');
    }

    return jsonDecode(response.body) as Map<String, dynamic>;
  }

  Future<List<String>> syncEvents(String token, List<Map<String, dynamic>> events) async {
    final response = await http.post(
      Uri.parse('$baseUrl/sync/events'),
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer $token',
      },
      body: jsonEncode({'items': events}),
    );

    if (response.statusCode >= 400) {
      throw Exception('Falha ao sincronizar');
    }

    final data = jsonDecode(response.body) as Map<String, dynamic>;
    return List<String>.from(data['synced'] as List);
  }
}
