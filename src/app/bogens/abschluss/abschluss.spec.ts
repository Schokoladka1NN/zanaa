import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Abschluss } from './abschluss';

describe('Abschluss', () => {
  let component: Abschluss;
  let fixture: ComponentFixture<Abschluss>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Abschluss]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Abschluss);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
