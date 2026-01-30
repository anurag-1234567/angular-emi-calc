import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Header } from '../../header/header';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-emicalculator',
  imports: [FormsModule,Header,CommonModule],
  templateUrl: './emicalculator.html',
  styleUrl: './emicalculator.css',
})
export class Emicalculator {
  amount: number = 0;
  interest: number = 0;
  time: number = 0;
  emi: number = 0;

  calculate() {
    if (this.amount <= 0 || this.interest <= 0 || this.time <= 0) {
      this.emi = 0;
      return;
    }
    const monthlyRate = this.interest / (12 * 100); // monthly interest
    const months = this.time * 12; // convert years to months

    this.emi =
      (this.amount * monthlyRate * Math.pow(1 + monthlyRate, months)) /
      (Math.pow(1 + monthlyRate, months) - 1);

    this.emi = Math.round(this.emi);
  }

reset() {
  this.amount = 0;
  this.interest = 0;
  this.time = 0,
    this.emi = 0;
}

}
