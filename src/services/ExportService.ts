import { Event, Task, Calendar } from '../types';
import { format } from 'date-fns';

class ExportService {
  /**
   * Export events to ICS (iCalendar) format
   */
  exportToICS(events: Event[], calendars: { [id: string]: Calendar }): string {
    const icsLines: string[] = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//TimeCraft//TimeCraft Calendar//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
    ];

    events.forEach(event => {
      const calendar = calendars[event.calendarId];
      const startDate = new Date(event.startDate);
      const endDate = new Date(event.endDate);

      icsLines.push('BEGIN:VEVENT');
      icsLines.push(`UID:${event.id}`);
      icsLines.push(`DTSTAMP:${this.formatICSDate(new Date())}`);
      icsLines.push(`DTSTART:${this.formatICSDate(startDate)}`);
      icsLines.push(`DTEND:${this.formatICSDate(endDate)}`);
      icsLines.push(`SUMMARY:${this.escapeICS(event.title)}`);

      if (event.description) {
        icsLines.push(`DESCRIPTION:${this.escapeICS(event.description)}`);
      }

      if (event.location) {
        icsLines.push(`LOCATION:${this.escapeICS(event.location)}`);
      }

      if (event.url) {
        icsLines.push(`URL:${event.url}`);
      }

      if (calendar) {
        icsLines.push(`CATEGORIES:${calendar.name}`);
      }

      icsLines.push('END:VEVENT');
    });

    icsLines.push('END:VCALENDAR');

    return icsLines.join('\r\n');
  }

  /**
   * Export events and tasks to JSON format
   */
  exportToJSON(
    events: Event[],
    tasks: Task[],
    calendars: { [id: string]: Calendar }
  ): string {
    const data = {
      version: '1.0',
      exportDate: new Date().toISOString(),
      calendars: Object.values(calendars),
      events,
      tasks,
    };

    return JSON.stringify(data, null, 2);
  }

  /**
   * Export events to CSV format
   */
  exportToCSV(events: Event[], calendars: { [id: string]: Calendar }): string {
    const headers = [
      'Title',
      'Start Date',
      'End Date',
      'All Day',
      'Location',
      'Description',
      'Calendar',
      'URL',
      'Notes',
    ];

    const rows = events.map(event => {
      const calendar = calendars[event.calendarId];
      return [
        this.escapeCSV(event.title),
        event.startDate,
        event.endDate,
        event.isAllDay ? 'Yes' : 'No',
        this.escapeCSV(event.location || ''),
        this.escapeCSV(event.description || ''),
        this.escapeCSV(calendar?.name || ''),
        this.escapeCSV(event.url || ''),
        this.escapeCSV(event.notes || ''),
      ];
    });

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.join(',')),
    ].join('\n');

    return csvContent;
  }

  /**
   * Import events from ICS format
   */
  importFromICS(icsContent: string): Partial<Event>[] {
    const events: Partial<Event>[] = [];
    const lines = icsContent.split(/\r?\n/);
    let currentEvent: Partial<Event> | null = null;

    for (const line of lines) {
      const trimmed = line.trim();

      if (trimmed === 'BEGIN:VEVENT') {
        currentEvent = {};
      } else if (trimmed === 'END:VEVENT' && currentEvent) {
        events.push(currentEvent);
        currentEvent = null;
      } else if (currentEvent && trimmed.includes(':')) {
        const [key, ...valueParts] = trimmed.split(':');
        const value = valueParts.join(':');

        switch (key) {
          case 'SUMMARY':
            currentEvent.title = this.unescapeICS(value);
            break;
          case 'DESCRIPTION':
            currentEvent.description = this.unescapeICS(value);
            break;
          case 'LOCATION':
            currentEvent.location = this.unescapeICS(value);
            break;
          case 'DTSTART':
            currentEvent.startDate = this.parseICSDate(value);
            break;
          case 'DTEND':
            currentEvent.endDate = this.parseICSDate(value);
            break;
          case 'URL':
            currentEvent.url = value;
            break;
        }
      }
    }

    return events;
  }

  /**
   * Import data from JSON format
   */
  importFromJSON(jsonContent: string): {
    events: Event[];
    tasks: Task[];
    calendars: Calendar[];
  } {
    const data = JSON.parse(jsonContent);

    return {
      events: data.events || [],
      tasks: data.tasks || [],
      calendars: data.calendars || [],
    };
  }

  // Helper methods
  private formatICSDate(date: Date): string {
    return format(date, "yyyyMMdd'T'HHmmss'Z'");
  }

  private parseICSDate(icsDate: string): string {
    // Simple parsing - could be enhanced
    const year = icsDate.substring(0, 4);
    const month = icsDate.substring(4, 6);
    const day = icsDate.substring(6, 8);
    const hour = icsDate.substring(9, 11);
    const minute = icsDate.substring(11, 13);
    const second = icsDate.substring(13, 15);

    return new Date(`${year}-${month}-${day}T${hour}:${minute}:${second}Z`).toISOString();
  }

  private escapeICS(text: string): string {
    return text
      .replace(/\\/g, '\\\\')
      .replace(/;/g, '\\;')
      .replace(/,/g, '\\,')
      .replace(/\n/g, '\\n');
  }

  private unescapeICS(text: string): string {
    return text
      .replace(/\\n/g, '\n')
      .replace(/\\,/g, ',')
      .replace(/\\;/g, ';')
      .replace(/\\\\/g, '\\');
  }

  private escapeCSV(text: string): string {
    if (text.includes(',') || text.includes('"') || text.includes('\n')) {
      return `"${text.replace(/"/g, '""')}"`;
    }
    return text;
  }
}

export default new ExportService();
