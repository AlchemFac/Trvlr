import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TripDataService } from '../trip-data';

@Component({
  selector: 'app-edit-trip',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './edit-trip.html',
  styleUrl: './edit-trip.css'
})
export class EditTrip implements OnInit {
  trip: any = {};
  message = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private tripService: TripDataService
  ) {}

  ngOnInit(): void {
    const code = this.route.snapshot.paramMap.get('tripCode');

    if (code) {
      this.tripService.getTrip(code).subscribe({
        next: (data) => {
          this.trip = data;
        },
        error: (err) => {
          console.error(err);
        }
      });
    }
  }

  onSubmit(): void {
    this.tripService.updateTrip(this.trip.code, this.trip).subscribe({
      next: () => {
        this.message = 'Trip updated successfully';
        setTimeout(() => {
          this.router.navigate(['/']);
        }, 1000);
      },
      error: (err) => {
        console.error(err);
      }
    });
  }
}