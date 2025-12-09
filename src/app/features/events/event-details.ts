import { EventsService } from './../../core/events.service';
import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { CartService } from '../../core/cart.service';

@Component({
  selector: 'app-event-details',
  template: `
    <div class="bg-white rounded-xl shadow-lg p-8 max-w-4xl mx-auto min-h-[600px]">
      <!-- TODO Mod 3: Use Input Binding for ID -->
      <h1 class="text-3xl font-bold mb-4">Event Details Placeholder</h1>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div class="md:col-span-2 space-y-4">
          <p class="text-gray-700 leading-relaxed text-lg">Description goes here...</p>

      <!-- Error State -->
      @if (eventResource.error()) {
        <div class="text-red-600 p-4 bg-red-50 rounded">Event not found.</div>
      }

      <!-- Success State -->
      <!-- Always check hasValue() before accessing value() -->
      @if (eventResource.hasValue()) {
        @let event = eventResource.value()!;

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 min-h-[600px]">
          <!-- Left: Content -->
          <div class="md:col-span-2 space-y-4">
            <h1 class="text-4xl font-bold text-gray-900">{{ event.title }}</h1>
            <p class="text-gray-500 text-lg">
              {{ event.date | date: 'fullDate' }} • {{ event.location }}
            </p>
            <p class="text-gray-700 leading-relaxed text-lg">{{ event.description }}</p>
          </div>

          <!-- Right: Actions -->
          <div class="bg-gray-50 p-6 rounded-xl h-fit border border-gray-100">
            <div class="h-48 bg-gray-200 rounded mb-4 overflow-hidden">
              <!-- We will optimize this image in Day 2 -->
              <img [src]="event.image" class="w-full h-full object-cover" />
            </div>

            <button
              (click)="addTicket()"
              class="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 shadow-lg transition"
            >
              Buy Tickets
            </button>
          </div>
        </div>

        <div class="bg-gray-50 p-6 rounded-xl h-fit border border-gray-100">
          <!-- Day 2 Mod 1: Defer Block for Map -->
          <div class="h-48 bg-gray-200 rounded mb-4 overflow-hidden">Map Loading...</div>

          <button
            class="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 shadow-lg transition"
          >
            Buy Tickets
          </button>
        </div>
      </div>
    </div>
  `,
})
export class EventDetails {
  // TODO Mod 3: id = input<string>()
  readonly id = input.required<string>();

  readonly eventsService = inject(EventsService);
  readonly cartService = inject(CartService);

  readonly eventResource = this.eventsService.getEventResource(this.id);

  addTicket() {
    this.cartService.addTicket(this.id());
  }
}
