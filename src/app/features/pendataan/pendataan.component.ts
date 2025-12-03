import { Component, OnInit } from '@angular/core';
import { RadioDataService, RadioItem } from '../../shared/services/radio-data.service';

@Component({
  selector: 'app-pendataan',
  templateUrl: './pendataan.component.html'
})
export class PendataanComponent implements OnInit {
  activeTab: 'ready' | 'open' | 'close' = 'ready';
  showEditPanel = false;
  showAddPanel = false;
  editingItem: RadioItem | null = null;
  editingTab: 'ready' | 'open' | 'close' = 'ready';
  newPetugas = '';
  newKeterangan = '';
  newStatus: 'ready' | 'open' | 'close' = 'ready';
  newKodaBarang = '';

  readyData: RadioItem[] = [];
  openData: RadioItem[] = [];
  closeData: RadioItem[] = [];

  // Pagination
  itemsPerPage = 10;
  currentPage: { ready: number; open: number; close: number } = { ready: 1, open: 1, close: 1 };
  itemsPerPageOptions = [10, 15, 20];

  constructor(private radioDataService: RadioDataService) { }

  ngOnInit() {
    this.loadData();
    
    // Subscribe to data changes from service
    this.radioDataService.readyData$.subscribe(data => {
      this.readyData = data;
    });
    this.radioDataService.openData$.subscribe(data => {
      this.openData = data;
    });
    this.radioDataService.closeData$.subscribe(data => {
      this.closeData = data;
    });
  }

  loadData() {
    this.readyData = this.radioDataService.getReadyData();
    this.openData = this.radioDataService.getOpenData();
    this.closeData = this.radioDataService.getCloseData();
  }

  // Membuka edit panel
  openEditPanel(item: RadioItem, tab: 'ready' | 'open' | 'close') {
    this.editingItem = { ...item };
    this.editingTab = tab;
    this.newPetugas = item.petugasMemakai || '';
    this.newKeterangan = item.keterangan || '';
    this.newStatus = tab;
    this.showEditPanel = true;
  }

  // Menutup edit panel
  closeEditPanel() {
    this.showEditPanel = false;
    this.editingItem = null;
    this.newPetugas = '';
    this.newKeterangan = '';
  }

  // Membuka add panel
  openAddPanel() {
    this.newKodaBarang = '';
    this.newPetugas = '';
    this.newKeterangan = '';
    this.newStatus = 'ready';
    this.showAddPanel = true;
  }

  // Menutup add panel
  closeAddPanel() {
    this.showAddPanel = false;
    this.newKodaBarang = '';
    this.newPetugas = '';
    this.newKeterangan = '';
  }

  // Menyimpan perubahan
  saveChanges() {
    if (!this.editingItem) return;

    const oldKodaBarang = this.editingItem.kodaBarang;
    const statusChanged = this.newStatus !== this.editingTab;

    if (statusChanged) {
      // Hapus dari tab lama
      this.removeFromTab(oldKodaBarang, this.editingTab);
      
      // Tambah ke tab baru dengan data yang diperbarui
      const newItem: RadioItem = {
        no: 0,
        kodaBarang: this.editingItem.kodaBarang,
        petugasMemakai: this.newStatus === 'ready' ? undefined : this.newPetugas,
        keterangan: this.newStatus === 'close' ? this.newKeterangan : undefined
      };

      this.addToTab(newItem, this.newStatus);
    } else {
      // Update di tab yang sama
      const currentData = this.getTabData(this.editingTab);
      const item = currentData?.find(i => i.kodaBarang === oldKodaBarang);
      if (item) {
        item.petugasMemakai = this.newStatus === 'ready' ? undefined : this.newPetugas;
        item.keterangan = this.newStatus === 'close' ? this.newKeterangan : undefined;
      }
    }

    this.updateService();
    this.closeEditPanel();
  }

  // Mendapatkan data berdasarkan tab
  getTabData(tab: 'ready' | 'open' | 'close'): RadioItem[] {
    if (tab === 'ready') return this.readyData;
    if (tab === 'open') return this.openData;
    return this.closeData;
  }

  // Menghapus dari tab
  removeFromTab(kodaBarang: string, tab: 'ready' | 'open' | 'close') {
    const data = this.getTabData(tab);
    const index = data.findIndex(item => item.kodaBarang === kodaBarang);
    if (index > -1) {
      data.splice(index, 1);
      // Update nomor
      data.forEach((item, idx) => item.no = idx + 1);
    }
  }

  // Menambah ke tab
  addToTab(item: RadioItem, tab: 'ready' | 'open' | 'close') {
    const data = this.getTabData(tab);
    item.no = data.length + 1;
    data.push(item);
  }

  // Menghapus radio
  deleteItem(kodaBarang: string, tab: 'ready' | 'open' | 'close') {
    if (confirm('Yakin ingin menghapus radio ini?')) {
      this.removeFromTab(kodaBarang, tab);
      this.updateService();
    }
  }

  // Update service dengan data terbaru
  updateService() {
    this.radioDataService.setReadyData(this.readyData);
    this.radioDataService.setOpenData(this.openData);
    this.radioDataService.setCloseData(this.closeData);
  }

  // Menyimpan radio baru
  saveNewRadio() {
    if (!this.newKodaBarang.trim()) {
      alert('Kode barang harus diisi!');
      return;
    }

    // Cek apakah kode barang sudah ada
    const allRadios = [...this.readyData, ...this.openData, ...this.closeData];
    if (allRadios.some(r => r.kodaBarang === this.newKodaBarang)) {
      alert('Kode barang sudah ada!');
      return;
    }

    // Tambah ke ready karena hanya bisa tambah di ready tanpa petugas
    const newItem: RadioItem = {
      no: 0,
      kodaBarang: this.newKodaBarang,
      petugasMemakai: undefined,
      keterangan: undefined
    };

    this.addToTab(newItem, 'ready');
    this.updateService();
    this.closeAddPanel();
  }

  // Pagination methods
  getPaginatedData(tab: 'ready' | 'open' | 'close'): RadioItem[] {
    const data = this.getTabData(tab);
    const page = tab === 'ready' ? this.currentPage.ready : tab === 'open' ? this.currentPage.open : this.currentPage.close;
    const startIndex = (page - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    return data.slice(startIndex, endIndex);
  }

  getTotalPages(tab: 'ready' | 'open' | 'close'): number {
    const data = this.getTabData(tab);
    return Math.ceil(data.length / this.itemsPerPage);
  }

  getCurrentPage(tab: 'ready' | 'open' | 'close'): number {
    return tab === 'ready' ? this.currentPage.ready : tab === 'open' ? this.currentPage.open : this.currentPage.close;
  }

  setCurrentPage(tab: 'ready' | 'open' | 'close', page: number) {
    if (tab === 'ready') this.currentPage.ready = page;
    else if (tab === 'open') this.currentPage.open = page;
    else this.currentPage.close = page;
  }

  changeItemsPerPage(value: number) {
    this.itemsPerPage = value;
    // Reset to page 1 untuk semua tab
    this.currentPage = { ready: 1, open: 1, close: 1 };
  }

  getStartItemNumber(tab: 'ready' | 'open' | 'close'): number {
    const page = tab === 'ready' ? this.currentPage.ready : tab === 'open' ? this.currentPage.open : this.currentPage.close;
    return (page - 1) * this.itemsPerPage + 1;
  }

  getEndItemNumber(tab: 'ready' | 'open' | 'close'): number {
    const data = this.getTabData(tab);
    const page = tab === 'ready' ? this.currentPage.ready : tab === 'open' ? this.currentPage.open : this.currentPage.close;
    return Math.min(page * this.itemsPerPage, data.length);
  }

  // Menghitung max-height table: tampil semua untuk <= 10 row, scroll untuk > 10 row
  getTableMaxHeight(tab: 'ready' | 'open' | 'close'): string {
    const paginatedData = this.getPaginatedData(tab);
    const dataCount = paginatedData.length;
    const rowHeight = 53; // height per row (px-4 py-3 = ~53px)
    
    // Jika data <= 10, tampil semua tanpa scroll
    if (dataCount <= 10) {
      return 'auto';
    }
    
    // Jika data > 10, max height untuk 10 row dengan scroll
    const maxRows = 10;
    return `${maxRows * rowHeight}px`;
  }
}