import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface RadioItem {
  no: number;
  kodaBarang: string;
  petugasMemakai?: string;
  keterangan?: string;
}

@Injectable({
  providedIn: 'root'
})
export class RadioDataService {
  private readyDataSubject = new BehaviorSubject<RadioItem[]>([
    { no: 1, kodaBarang: 'RAD-201' },
    { no: 2, kodaBarang: 'RAD-202' },
    { no: 3, kodaBarang: 'RAD-203' },
    { no: 4, kodaBarang: 'RAD-204' },
    { no: 5, kodaBarang: 'RAD-205' },
    { no: 6, kodaBarang: 'RAD-206' },
    { no: 7, kodaBarang: 'RAD-207' }
  ]);

  private openDataSubject = new BehaviorSubject<RadioItem[]>([
    { no: 1, kodaBarang: 'RAD-001', petugasMemakai: 'Budi Santoso' },
    { no: 2, kodaBarang: 'RAD-002', petugasMemakai: 'Ahmad Wijaya' },
    { no: 3, kodaBarang: 'RAD-003', petugasMemakai: 'Siti Nurhaliza' },
    { no: 4, kodaBarang: 'RAD-004', petugasMemakai: 'Rizki Pratama' },
    { no: 5, kodaBarang: 'RAD-008', petugasMemakai: 'Hendra Kusuma' },
    { no: 6, kodaBarang: 'RAD-009', petugasMemakai: 'Lina Mardiana' },
    { no: 7, kodaBarang: 'RAD-010', petugasMemakai: 'Bambang Irawan' },
    { no: 8, kodaBarang: 'RAD-011', petugasMemakai: 'Citra Dewi' },
    { no: 9, kodaBarang: 'RAD-012', petugasMemakai: 'Doni Hermawan' },
    { no: 10, kodaBarang: 'RAD-013', petugasMemakai: 'Eka Susanti' },
    { no: 11, kodaBarang: 'RAD-014', petugasMemakai: 'Fajar Satria' }
  ]);

  private closeDataSubject = new BehaviorSubject<RadioItem[]>([
    { no: 1, kodaBarang: 'RAD-005', petugasMemakai: 'Agus Setiawan', keterangan: 'Layar rusak' },
    { no: 2, kodaBarang: 'RAD-006', petugasMemakai: 'Dewi Handayani', keterangan: 'Baterai tidak berfungsi' },
    { no: 3, kodaBarang: 'RAD-007', petugasMemakai: 'Eka Putra', keterangan: 'Antena patah' },
    { no: 4, kodaBarang: 'RAD-015', petugasMemakai: 'Gina Handayani', keterangan: 'Tombol rusak' },
    { no: 5, kodaBarang: 'RAD-016', petugasMemakai: 'Hario Wijaya', keterangan: 'Speaker mati' },
    { no: 6, kodaBarang: 'RAD-017', petugasMemakai: 'Intan Sari', keterangan: 'Mikrofon tidak jelas' },
    { no: 7, kodaBarang: 'RAD-018', petugasMemakai: 'Joko Hermawan', keterangan: 'Konektor longgar' },
    { no: 8, kodaBarang: 'RAD-019', petugasMemakai: 'Kiki Amelia', keterangan: 'Display error' }
  ]);

  readyData$ = this.readyDataSubject.asObservable();
  openData$ = this.openDataSubject.asObservable();
  closeData$ = this.closeDataSubject.asObservable();

  constructor() { }

  getReadyData(): RadioItem[] {
    return this.readyDataSubject.value;
  }

  getOpenData(): RadioItem[] {
    return this.openDataSubject.value;
  }

  getCloseData(): RadioItem[] {
    return this.closeDataSubject.value;
  }

  setReadyData(data: RadioItem[]): void {
    this.readyDataSubject.next(data);
  }

  setOpenData(data: RadioItem[]): void {
    this.openDataSubject.next(data);
  }

  setCloseData(data: RadioItem[]): void {
    this.closeDataSubject.next(data);
  }

  getTotalCounts(): { ready: number; open: number; close: number } {
    return {
      ready: this.readyDataSubject.value.length,
      open: this.openDataSubject.value.length,
      close: this.closeDataSubject.value.length
    };
  }

  getPercentages(): { ready: number; open: number; close: number } {
    const counts = this.getTotalCounts();
    const total = counts.ready + counts.open + counts.close;

    if (total === 0) {
      return { ready: 0, open: 0, close: 0 };
    }

    return {
      ready: Math.round((counts.ready / total) * 100),
      open: Math.round((counts.open / total) * 100),
      close: Math.round((counts.close / total) * 100)
    };
  }
}
