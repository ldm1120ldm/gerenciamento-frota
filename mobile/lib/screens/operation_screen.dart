import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:uuid/uuid.dart';
import '../models/operation_event.dart';
import '../services/api_service.dart';
import '../services/local_db_service.dart';

class OperationScreen extends StatefulWidget {
  const OperationScreen({super.key});

  @override
  State<OperationScreen> createState() => _OperationScreenState();
}

class _OperationScreenState extends State<OperationScreen> {
  final _db = LocalDbService.instance;
  final _api = ApiService();
  final _uuid = const Uuid();
  final _equipmentController = TextEditingController(text: '1');
  final events = const [
    'LOADING_START',
    'LOADING_END',
    'HAUL_TO_DUMP',
    'DUMP_START',
    'DUMP_END',
    'RETURN_TO_LOAD',
    'MAINTENANCE_STOP',
    'RESTROOM_STOP',
    'OTHER_STOP',
  ];

  String _message = 'Pronto para operar.';

  Future<void> _register(String eventType) async {
    final prefs = await SharedPreferences.getInstance();
    final userId = prefs.getInt('userId') ?? 1;
    final equipmentId = int.tryParse(_equipmentController.text) ?? 1;

    final event = OperationEvent(
      uuid: _uuid.v4(),
      equipmentId: equipmentId,
      userId: userId,
      eventType: eventType,
      eventTime: DateTime.now(),
    );

    await _db.saveEvent(event);

    setState(() {
      _message = 'Evento $eventType salvo localmente.';
    });
  }

  Future<void> _sync() async {
    final prefs = await SharedPreferences.getInstance();
    final token = prefs.getString('token');
    if (token == null) return;

    try {
      final pending = await _db.pendingEvents();
      final synced = await _api.syncEvents(token, pending);
      await _db.markSynced(synced);
      setState(() {
        _message = '${synced.length} eventos sincronizados.';
      });
    } catch (_) {
      setState(() {
        _message = 'Falha na sincronizacao. Os eventos continuam salvos no aparelho.';
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Operacao de Mineracao'),
        actions: [
          IconButton(onPressed: _sync, icon: const Icon(Icons.sync)),
        ],
      ),
      body: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            TextField(
              controller: _equipmentController,
              keyboardType: TextInputType.number,
              decoration: const InputDecoration(labelText: 'ID do equipamento'),
            ),
            const SizedBox(height: 16),
            Expanded(
              child: GridView.count(
                crossAxisCount: 2,
                crossAxisSpacing: 12,
                mainAxisSpacing: 12,
                children: events
                    .map(
                      (event) => ElevatedButton(
                        onPressed: () => _register(event),
                        child: Text(event.replaceAll('_', '\n'), textAlign: TextAlign.center),
                      ),
                    )
                    .toList(),
              ),
            ),
            const SizedBox(height: 12),
            Text(_message),
          ],
        ),
      ),
    );
  }
}
