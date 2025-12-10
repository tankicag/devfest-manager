import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { TICKETS_URL } from './tokens';

// Shape of data from json-server
export interface TicketEntry {
  id: string; // database ID
  eventId: string; // our actual event ID
}

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private readonly http = inject(HttpClient);
  private readonly ticketsUrl = inject(TICKETS_URL);

  private ticketsIds = signal<string[]>([]);

  readonly count = computed(() => this.ticketsIds().length);

  constructor() {
    this.loadTickets();
  }

  private loadTickets() {
    this.http.get<TicketEntry[]>(this.ticketsUrl).subscribe({
      next: (data) => {
        const ids = data.map((t) => t.eventId);
        this.ticketsIds.set(ids);
      },
      error: (err) => console.error('Failed to load tickets', err),
    });
  }

  addTicket(eventId: string) {
    const previousIds = this.ticketsIds();
    this.ticketsIds.update((ids) => [...ids, eventId]);
    this.http.post(this.ticketsUrl, { eventId }).subscribe({
      next: () => console.log('Ticket synced to backend'),
      error: (err) => {
        console.error('Sync failed, reverting state', err);
        // D. Revert on Error
        this.ticketsIds.set(previousIds);
        alert('Failed to add ticket to cart.');
      },
    });
  }
}
