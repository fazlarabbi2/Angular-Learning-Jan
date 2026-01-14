import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  // Properties for metrics
  salesValue: number = 40000;
  targetValue: number = 100000;

  // Properties for styling demostrations
  performance: string = 'poor'; // can be 'good', 'average', 'poor'
  isActive: boolean = true;
  statusColor: string = 'green';
  fontSize: number = 24;

  // Employee data list for demostrations
  employees: Array<{ id: number; name: string; position: string; salary: number }> = [
    { id: 1, name: 'Alice Johnson', position: 'Developer', salary: 60000 },
    { id: 2, name: 'Bob Smith', position: 'Designer', salary: 55000 },
    { id: 3, name: 'Charlie Brown', position: 'Manager', salary: 80000 },
    { id: 4, name: 'Diana Prince', position: 'Analyst', salary: 65000 },
  ];

  getPerformanceColor(): string {
    const percentage = (this.salesValue / this.targetValue) * 100;

    if (percentage < 50) {
      return 'red';
    } else if (percentage < 80) {
      return 'orange';
    } else {
      return 'green';
    }
  }

  getPerformanceClass(): string {
    const percentage = (this.salesValue / this.targetValue) * 100;

    if (percentage < 50) {
      return 'danger';
    } else if (percentage < 80) {
      return 'warning';
    } else {
      return 'success';
    }
  }

  shouldShowWarning(): boolean {
    const percentage = (this.salesValue / this.targetValue) * 100;
    return percentage < 50;
  }

  getHighPerformers():{id: number; name:string, position: string, salary: number}[]{
    return this.employees.filter(emp=>emp.salary>=60000);
  }

  getPerformanceLevel(): string{
    const percentage = (this.salesValue / this.targetValue) * 100;

    if(percentage < 50) return 'poor';
    else if(percentage <= 100) return 'average';
    else return 'good';
  }
}

