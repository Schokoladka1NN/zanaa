import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Jahres } from './jahres';

describe('Jahres', () => {
  let component: Jahres;
  let fixture: ComponentFixture<Jahres>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Jahres]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Jahres);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
