import SQLite from 'react-native-sqlite-storage';
import { Event, Calendar, Task } from '../types';

SQLite.enablePromise(true);

class Database {
  private db: SQLite.SQLiteDatabase | null = null;

  async init(): Promise<void> {
    try {
      this.db = await SQLite.openDatabase({
        name: 'timecraft.db',
        location: 'default',
      });

      await this.createTables();
      console.log('Database initialized successfully');
    } catch (error) {
      console.error('Database initialization failed:', error);
      throw error;
    }
  }

  private async createTables(): Promise<void> {
    if (!this.db) throw new Error('Database not initialized');

    const createEventsTable = `
      CREATE TABLE IF NOT EXISTS events (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        description TEXT,
        start_date TEXT NOT NULL,
        end_date TEXT NOT NULL,
        is_all_day INTEGER NOT NULL DEFAULT 0,
        location TEXT,
        location_coordinates TEXT,
        color TEXT,
        calendar_id TEXT NOT NULL,
        recurrence_rule TEXT,
        recurrence_id TEXT,
        reminder_timestamps TEXT,
        notification_ids TEXT,
        attachments TEXT,
        url TEXT,
        notes TEXT,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL,
        deleted_at TEXT,
        FOREIGN KEY (calendar_id) REFERENCES calendars(id)
      );
    `;

    const createCalendarsTable = `
      CREATE TABLE IF NOT EXISTS calendars (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        color TEXT NOT NULL,
        icon TEXT,
        is_visible INTEGER NOT NULL DEFAULT 1,
        sort_order INTEGER NOT NULL DEFAULT 0,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
      );
    `;

    const createTasksTable = `
      CREATE TABLE IF NOT EXISTS tasks (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        description TEXT,
        due_date TEXT,
        completed INTEGER NOT NULL DEFAULT 0,
        completed_at TEXT,
        priority INTEGER NOT NULL DEFAULT 0,
        calendar_id TEXT NOT NULL,
        reminder_timestamps TEXT,
        subtasks TEXT,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL,
        FOREIGN KEY (calendar_id) REFERENCES calendars(id)
      );
    `;

    await this.db.executeSql(createEventsTable);
    await this.db.executeSql(createCalendarsTable);
    await this.db.executeSql(createTasksTable);

    // Create indexes
    await this.db.executeSql('CREATE INDEX IF NOT EXISTS idx_events_start_date ON events(start_date)');
    await this.db.executeSql('CREATE INDEX IF NOT EXISTS idx_events_calendar_id ON events(calendar_id)');
    await this.db.executeSql('CREATE INDEX IF NOT EXISTS idx_tasks_due_date ON tasks(due_date)');
    await this.db.executeSql('CREATE INDEX IF NOT EXISTS idx_tasks_calendar_id ON tasks(calendar_id)');
  }

  // Calendar operations
  async createCalendar(calendar: Calendar): Promise<void> {
    if (!this.db) throw new Error('Database not initialized');

    const query = `
      INSERT INTO calendars (id, name, color, icon, is_visible, sort_order, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    await this.db.executeSql(query, [
      calendar.id,
      calendar.name,
      calendar.color,
      calendar.icon || null,
      calendar.isVisible ? 1 : 0,
      calendar.sortOrder,
      calendar.createdAt,
      calendar.updatedAt,
    ]);
  }

  async getCalendars(): Promise<Calendar[]> {
    if (!this.db) throw new Error('Database not initialized');

    const [results] = await this.db.executeSql('SELECT * FROM calendars ORDER BY sort_order');
    const calendars: Calendar[] = [];

    for (let i = 0; i < results.rows.length; i++) {
      const row = results.rows.item(i);
      calendars.push({
        id: row.id,
        name: row.name,
        color: row.color,
        icon: row.icon,
        isVisible: row.is_visible === 1,
        sortOrder: row.sort_order,
        createdAt: row.created_at,
        updatedAt: row.updated_at,
      });
    }

    return calendars;
  }

  async updateCalendar(calendar: Calendar): Promise<void> {
    if (!this.db) throw new Error('Database not initialized');

    const query = `
      UPDATE calendars
      SET name = ?, color = ?, icon = ?, is_visible = ?, sort_order = ?, updated_at = ?
      WHERE id = ?
    `;

    await this.db.executeSql(query, [
      calendar.name,
      calendar.color,
      calendar.icon || null,
      calendar.isVisible ? 1 : 0,
      calendar.sortOrder,
      calendar.updatedAt,
      calendar.id,
    ]);
  }

  async deleteCalendar(id: string): Promise<void> {
    if (!this.db) throw new Error('Database not initialized');

    await this.db.executeSql('DELETE FROM events WHERE calendar_id = ?', [id]);
    await this.db.executeSql('DELETE FROM tasks WHERE calendar_id = ?', [id]);
    await this.db.executeSql('DELETE FROM calendars WHERE id = ?', [id]);
  }

  // Event operations
  async createEvent(event: Event): Promise<void> {
    if (!this.db) throw new Error('Database not initialized');

    const query = `
      INSERT INTO events (
        id, title, description, start_date, end_date, is_all_day, location,
        location_coordinates, color, calendar_id, recurrence_rule, recurrence_id,
        reminder_timestamps, notification_ids, attachments, url, notes,
        created_at, updated_at, deleted_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    await this.db.executeSql(query, [
      event.id,
      event.title,
      event.description || null,
      event.startDate,
      event.endDate,
      event.isAllDay ? 1 : 0,
      event.location || null,
      event.locationCoordinates ? JSON.stringify(event.locationCoordinates) : null,
      event.color || null,
      event.calendarId,
      event.recurrenceRule || null,
      event.recurrenceId || null,
      event.reminderTimestamps ? JSON.stringify(event.reminderTimestamps) : null,
      event.notificationIds ? JSON.stringify(event.notificationIds) : null,
      event.attachments ? JSON.stringify(event.attachments) : null,
      event.url || null,
      event.notes || null,
      event.createdAt,
      event.updatedAt,
      event.deletedAt || null,
    ]);
  }

  async getEvents(startDate?: string, endDate?: string): Promise<Event[]> {
    if (!this.db) throw new Error('Database not initialized');

    let query = 'SELECT * FROM events WHERE deleted_at IS NULL';
    const params: string[] = [];

    if (startDate && endDate) {
      query += ' AND ((start_date >= ? AND start_date <= ?) OR (end_date >= ? AND end_date <= ?))';
      params.push(startDate, endDate, startDate, endDate);
    }

    query += ' ORDER BY start_date';

    const [results] = await this.db.executeSql(query, params);
    const events: Event[] = [];

    for (let i = 0; i < results.rows.length; i++) {
      const row = results.rows.item(i);
      events.push(this.parseEventRow(row));
    }

    return events;
  }

  async getEventById(id: string): Promise<Event | null> {
    if (!this.db) throw new Error('Database not initialized');

    const [results] = await this.db.executeSql('SELECT * FROM events WHERE id = ? AND deleted_at IS NULL', [id]);

    if (results.rows.length === 0) return null;

    return this.parseEventRow(results.rows.item(0));
  }

  async updateEvent(event: Event): Promise<void> {
    if (!this.db) throw new Error('Database not initialized');

    const query = `
      UPDATE events SET
        title = ?, description = ?, start_date = ?, end_date = ?, is_all_day = ?,
        location = ?, location_coordinates = ?, color = ?, calendar_id = ?,
        recurrence_rule = ?, recurrence_id = ?, reminder_timestamps = ?,
        notification_ids = ?, attachments = ?, url = ?, notes = ?, updated_at = ?
      WHERE id = ?
    `;

    await this.db.executeSql(query, [
      event.title,
      event.description || null,
      event.startDate,
      event.endDate,
      event.isAllDay ? 1 : 0,
      event.location || null,
      event.locationCoordinates ? JSON.stringify(event.locationCoordinates) : null,
      event.color || null,
      event.calendarId,
      event.recurrenceRule || null,
      event.recurrenceId || null,
      event.reminderTimestamps ? JSON.stringify(event.reminderTimestamps) : null,
      event.notificationIds ? JSON.stringify(event.notificationIds) : null,
      event.attachments ? JSON.stringify(event.attachments) : null,
      event.url || null,
      event.notes || null,
      event.updatedAt,
      event.id,
    ]);
  }

  async deleteEvent(id: string): Promise<void> {
    if (!this.db) throw new Error('Database not initialized');

    // Soft delete
    await this.db.executeSql('UPDATE events SET deleted_at = ? WHERE id = ?', [
      new Date().toISOString(),
      id,
    ]);
  }

  async hardDeleteEvent(id: string): Promise<void> {
    if (!this.db) throw new Error('Database not initialized');

    await this.db.executeSql('DELETE FROM events WHERE id = ?', [id]);
  }

  // Task operations
  async createTask(task: Task): Promise<void> {
    if (!this.db) throw new Error('Database not initialized');

    const query = `
      INSERT INTO tasks (
        id, title, description, due_date, completed, completed_at, priority,
        calendar_id, reminder_timestamps, subtasks, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    await this.db.executeSql(query, [
      task.id,
      task.title,
      task.description || null,
      task.dueDate || null,
      task.completed ? 1 : 0,
      task.completedAt || null,
      task.priority,
      task.calendarId,
      task.reminderTimestamps ? JSON.stringify(task.reminderTimestamps) : null,
      task.subtasks ? JSON.stringify(task.subtasks) : null,
      task.createdAt,
      task.updatedAt,
    ]);
  }

  async getTasks(): Promise<Task[]> {
    if (!this.db) throw new Error('Database not initialized');

    const [results] = await this.db.executeSql('SELECT * FROM tasks ORDER BY due_date, priority DESC');
    const tasks: Task[] = [];

    for (let i = 0; i < results.rows.length; i++) {
      const row = results.rows.item(i);
      tasks.push(this.parseTaskRow(row));
    }

    return tasks;
  }

  async updateTask(task: Task): Promise<void> {
    if (!this.db) throw new Error('Database not initialized');

    const query = `
      UPDATE tasks SET
        title = ?, description = ?, due_date = ?, completed = ?, completed_at = ?,
        priority = ?, calendar_id = ?, reminder_timestamps = ?, subtasks = ?, updated_at = ?
      WHERE id = ?
    `;

    await this.db.executeSql(query, [
      task.title,
      task.description || null,
      task.dueDate || null,
      task.completed ? 1 : 0,
      task.completedAt || null,
      task.priority,
      task.calendarId,
      task.reminderTimestamps ? JSON.stringify(task.reminderTimestamps) : null,
      task.subtasks ? JSON.stringify(task.subtasks) : null,
      task.updatedAt,
      task.id,
    ]);
  }

  async deleteTask(id: string): Promise<void> {
    if (!this.db) throw new Error('Database not initialized');

    await this.db.executeSql('DELETE FROM tasks WHERE id = ?', [id]);
  }

  // Search
  async searchEvents(query: string): Promise<Event[]> {
    if (!this.db) throw new Error('Database not initialized');

    const searchQuery = `
      SELECT * FROM events
      WHERE deleted_at IS NULL
      AND (title LIKE ? OR description LIKE ? OR location LIKE ? OR notes LIKE ?)
      ORDER BY start_date
    `;

    const searchTerm = `%${query}%`;
    const [results] = await this.db.executeSql(searchQuery, [searchTerm, searchTerm, searchTerm, searchTerm]);
    const events: Event[] = [];

    for (let i = 0; i < results.rows.length; i++) {
      events.push(this.parseEventRow(results.rows.item(i)));
    }

    return events;
  }

  async searchTasks(query: string): Promise<Task[]> {
    if (!this.db) throw new Error('Database not initialized');

    const searchQuery = `
      SELECT * FROM tasks
      WHERE title LIKE ? OR description LIKE ?
      ORDER BY due_date
    `;

    const searchTerm = `%${query}%`;
    const [results] = await this.db.executeSql(searchQuery, [searchTerm, searchTerm]);
    const tasks: Task[] = [];

    for (let i = 0; i < results.rows.length; i++) {
      tasks.push(this.parseTaskRow(results.rows.item(i)));
    }

    return tasks;
  }

  // Helper methods
  private parseEventRow(row: any): Event {
    return {
      id: row.id,
      title: row.title,
      description: row.description,
      startDate: row.start_date,
      endDate: row.end_date,
      isAllDay: row.is_all_day === 1,
      location: row.location,
      locationCoordinates: row.location_coordinates ? JSON.parse(row.location_coordinates) : undefined,
      color: row.color,
      calendarId: row.calendar_id,
      recurrenceRule: row.recurrence_rule,
      recurrenceId: row.recurrence_id,
      reminderTimestamps: row.reminder_timestamps ? JSON.parse(row.reminder_timestamps) : undefined,
      notificationIds: row.notification_ids ? JSON.parse(row.notification_ids) : undefined,
      attachments: row.attachments ? JSON.parse(row.attachments) : undefined,
      url: row.url,
      notes: row.notes,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
      deletedAt: row.deleted_at,
    };
  }

  private parseTaskRow(row: any): Task {
    return {
      id: row.id,
      title: row.title,
      description: row.description,
      dueDate: row.due_date,
      completed: row.completed === 1,
      completedAt: row.completed_at,
      priority: row.priority,
      calendarId: row.calendar_id,
      reminderTimestamps: row.reminder_timestamps ? JSON.parse(row.reminder_timestamps) : undefined,
      subtasks: row.subtasks ? JSON.parse(row.subtasks) : undefined,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    };
  }

  async close(): Promise<void> {
    if (this.db) {
      await this.db.close();
      this.db = null;
    }
  }
}

export default new Database();
