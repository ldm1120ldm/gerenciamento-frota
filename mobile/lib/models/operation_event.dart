class OperationEvent {
  final String uuid;
  final int equipmentId;
  final int userId;
  final String eventType;
  final DateTime eventTime;
  final String? notes;
  final int synced;

  OperationEvent({
    required this.uuid,
    required this.equipmentId,
    required this.userId,
    required this.eventType,
    required this.eventTime,
    this.notes,
    this.synced = 0,
  });

  Map<String, dynamic> toMap() {
    return {
      'uuid': uuid,
      'equipmentId': equipmentId,
      'userId': userId,
      'eventType': eventType,
      'eventTime': eventTime.toIso8601String(),
      'notes': notes,
      'synced': synced,
    };
  }
}
