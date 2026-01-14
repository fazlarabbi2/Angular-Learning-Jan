import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-sip-calculator',
  imports: [FormsModule],
  templateUrl: './sip-calculator.html',
  styleUrl: './sip-calculator.css',
})


export class SipCalculator {
  title: string = 'SIP Investment Calculator';

  // For property binding examples
  buttonToolTip: string = "Click to calculate SIP returns";

  // // For Safe navigation demo
  // fundName: string | null = null;

  // Input Parameters
  monthlyAmount: number = 5000; // in currency units
  investmentPeriod: number = 10; // in years
  expectedRateOfReturn: number = 12; // in percentage


  // Calculated Results
  totalInvestment: number = 0;
  maturityAmount: number = 0;
  expectedReturnRate: number = 0;

  constructor() {
    this.calculateReturns();
  }

  // Calculate actual SIP returns
  calculateReturns(): void {
    this.totalInvestment = this.monthlyAmount * 12 * this.investmentPeriod;

    // Simplified SIP Calculation
    const monthlyRate = this.expectedRateOfReturn / 12 / 100;
    const months = this.investmentPeriod * 12;

    // Using compound interest formula for SIP
    const compoundFactor = (Math.pow(1 + monthlyRate, months));
    this.maturityAmount = Math.round(this.monthlyAmount * ((compoundFactor - 1) / monthlyRate) * (1 + monthlyRate));


    // Calculated Returns
    this.expectedReturnRate = this.maturityAmount - this.totalInvestment;
  }


  // Simple calculation method (to be replaced with actual logic)
  calculateYearlyInvestment(): number {
    return this.monthlyAmount * 12;
  }

  // Method to adjust monthly amount
  // adjustAmount(amount: number): void {
  //   this.monthlyAmount = Math.max(0, this.monthlyAmount + amount);
  // }

  // Method to show event details
  // showEventDetails(event: MouseEvent): void {
  //   console.log("Clicked at coordinates: ", event.clientX, event.clientY);
  // }

  // // Input event handler
  // updateMonthlyAmount(event: Event): void {
  //   const target = event.target as HTMLInputElement;
  //   const value: number = +target.value;

  //   if (isNaN(value)) {
  //     this.monthlyAmount = 0;
  //   }
  //   else {
  //     this.monthlyAmount = value;
  //   }
  // }

  // updatePeriod(event: Event): void {
  //   const target = event.target as HTMLInputElement;
  //   const value: number = +target.value;

  //   if (isNaN(value) || value <= 0) {
  //     this.investmentPeriod = 1;
  //   }
  //   else {
  //     this.investmentPeriod = value;
  //   }
  // }

  // updateReturnRate(event: Event): void {
  //   const target = event.target as HTMLInputElement;
  //   const value: number = +target.value;

  //   if (isNaN(value) || value <= 0) {
  //     this.expectedRateOfReturn = 1;
  //   }
  //   else {
  //     this.expectedRateOfReturn = value;
  //   }

  onPeriodComplete(event: Event): void {
    console.log("Change event fired for investment period");
  }

  // Property to tracking currently editing field
  currentlyEditing: string = '';

  onFieldFocus(fieldName: string): void {
    this.currentlyEditing = fieldName;
  }

  onFieldBlur(): void {
    this.currentlyEditing = '';
  }
}
