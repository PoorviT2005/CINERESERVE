import { Component } from '@angular/core'; 
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  seats: any[] = [];
  selectedSeats: any[] = [];
  total = 0;

  constructor() {

    const rows = ['A','B','C','D','E','F','G','H'];

    rows.forEach(row => {

      for(let i=1; i<=10; i++){

        this.seats.push({
          row,
          number: i,
          selected: false,
          sold: false
        });

      }

    });

  }

  toggleSeat(seat:any){

    if(seat.sold) return;

    seat.selected = !seat.selected;

    if(seat.selected){

      this.selectedSeats.push(seat);

    } else {

      this.selectedSeats =
      this.selectedSeats.filter(
        x => !(x.row == seat.row && x.number == seat.number)
      );

    }

    this.calculate();

  }

  calculate(){

    this.total = 0;

    this.selectedSeats.forEach(x => {

      if(x.row === 'G' || x.row === 'H'){
        this.total += 300;
      } else {
        this.total += 200;
      }

    });

  }

  bookSeats(){

    this.selectedSeats.forEach(x => {
      x.sold = true;
      x.selected = false;
    });

    alert("Booking Successful 🎉");

    this.selectedSeats = [];
    this.total = 0;

  }

}