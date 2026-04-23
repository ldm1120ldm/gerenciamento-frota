import 'package:path/path.dart';
import 'package:sqflite/sqflite.dart';
import '../models/operation_event.dart';

class LocalDbService {
  static final LocalDbService instance = LocalDbService._internal();
  factory LocalDbService() => instance;
  LocalDbService._internal();

  Database? _db;

  Future<Database> get database async {
    if (_db != null) return _db!;
    _db = await _initDb();
    return _db!;
  }

  Future<Database> _initDb() async {
    final dbPath = await getDatabasesPath();
    final path = join(dbPath, 'mining_mobile.db');

    return openDatabase(
      path,
      version: 1,
      onCreate: (db, version) async {
        await db.execute('''
          CREATE TABLE operation_events (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            uuid TEXT UNIQUE,
            equipmentId INTEGER,
            userId INTEGER,
            eventType TEXT,
            eventTime TEXT,
            notes TEXT,
            synced INTEGER DEFAULT 0
          )
        ''');
      },
    );
  }

  Future<void> saveEvent(OperationEvent event) async {
    final db = await database;
    await db.insert('operation_events', event.toMap(), conflictAlgorithm: ConflictAlgorithm.replace);
  }

  Future<List<Map<String, dynamic>>> pendingEvents() async {
    final db = await database;
    return db.query('operation_events', where: 'synced = ?', whereArgs: [0], orderBy: 'id ASC');
  }

  Future<void> markSynced(List<String> uuids) async {
    final db = await database;
    final batch = db.batch();
    for (final uuid in uuids) {
      batch.update('operation_events', {'synced': 1}, where: 'uuid = ?', whereArgs: [uuid]);
    }
    await batch.commit(noResult: true);
  }
}
