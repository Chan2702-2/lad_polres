import { Component, OnInit } from '@angular/core';
import { RadioDataService } from '../../shared/services/radio-data.service';

interface Month {
  value: string;
  name: string;
}

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent implements OnInit {
  showFilter: boolean = false;
  selectedYear: string = '';
  selectedMonth: string = '';
  selectedDay: string = '';
  
  currentYear: number = 0;
  currentMonth: string = '';
  currentDay: number = 0;
  
  years: number[] = [];
  months: Month[] = [
    { value: '01', name: 'Januari' },
    { value: '02', name: 'Februari' },
    { value: '03', name: 'Maret' },
    { value: '04', name: 'April' },
    { value: '05', name: 'Mei' },
    { value: '06', name: 'Juni' },
    { value: '07', name: 'Juli' },
    { value: '08', name: 'Agustus' },
    { value: '09', name: 'September' },
    { value: '10', name: 'Oktober' },
    { value: '11', name: 'November' },
    { value: '12', name: 'Desember' }
  ];
  days: number[] = [];

  // Radio statistics
  readyCount: number = 0;
  openCount: number = 0;
  closeCount: number = 0;
  readyPercentage: number = 0;
  openPercentage: number = 0;
  closePercentage: number = 0;

  // Radio data for list display
  openData: any[] = [];

  constructor(private radioDataService: RadioDataService) { }

  ngOnInit() {
    this.initializeYears();
    this.setCurrentDate();
    this.updateRadioStats();

    // Subscribe to data changes
    this.radioDataService.readyData$.subscribe(() => this.updateRadioStats());
    this.radioDataService.openData$.subscribe(data => {
      this.updateRadioStats();
      this.openData = data;
    });
    this.radioDataService.closeData$.subscribe(() => this.updateRadioStats());
  }

  updateRadioStats() {
    const counts = this.radioDataService.getTotalCounts();
    const percentages = this.radioDataService.getPercentages();

    this.readyCount = counts.ready;
    this.openCount = counts.open;
    this.closeCount = counts.close;
    
    this.readyPercentage = percentages.ready;
    this.openPercentage = percentages.open;
    this.closePercentage = percentages.close;
  }

  initializeYears() {
    const now = new Date();
    this.currentYear = now.getFullYear();
    
    // Generate tahun dari 5 tahun lalu hingga 5 tahun ke depan
    for (let year = this.currentYear - 5; year <= this.currentYear + 5; year++) {
      this.years.push(year);
    }
  }

  setCurrentDate() {
    const now = new Date();
    this.currentYear = now.getFullYear();
    
    // Format month dengan leading zero
    const monthNum = now.getMonth() + 1;
    this.currentMonth = monthNum < 10 ? `0${monthNum}` : `${monthNum}`;
    
    this.currentDay = now.getDate();
  }

  toggleFilter() {
    this.showFilter = !this.showFilter;
  }

  onYearChange() {
    // Reset bulan dan hari ketika tahun berubah
    this.selectedMonth = '';
    this.selectedDay = '';
    this.days = [];
  }

  onMonthChange() {
    // Reset hari dan generate hari sesuai dengan bulan dan tahun yang dipilih
    this.selectedDay = '';
    this.generateDays();
  }

  generateDays() {
    if (!this.selectedYear || !this.selectedMonth) {
      this.days = [];
      return;
    }

    const year = parseInt(this.selectedYear);
    const month = parseInt(this.selectedMonth);
    
    // Hitung jumlah hari dalam bulan
    const daysInMonth = new Date(year, month, 0).getDate();
    
    this.days = [];
    for (let day = 1; day <= daysInMonth; day++) {
      this.days.push(day);
    }
  }

  getFormattedPeriod(): string {
    // Jika tidak ada filter, tampilkan periode saat ini
    if (!this.selectedYear) {
      const monthName = this.months.find(m => m.value === this.currentMonth)?.name || '';
      return `${this.currentDay} ${monthName} ${this.currentYear}`;
    }

    const monthName = this.months.find(m => m.value === this.selectedMonth)?.name || '';
    
    if (!this.selectedMonth && !this.selectedDay) {
      return this.selectedYear;
    }

    if (this.selectedMonth && !this.selectedDay) {
      return `${monthName} ${this.selectedYear}`;
    }

    if (this.selectedMonth && this.selectedDay) {
      return `${this.selectedDay} ${monthName} ${this.selectedYear}`;
    }

    return this.selectedYear;
  }
}
