import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PendataanComponent } from './pendataan.component';

describe('PendataanComponent', () => {
  let component: PendataanComponent;
  let fixture: ComponentFixture<PendataanComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PendataanComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PendataanComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
