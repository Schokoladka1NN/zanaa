import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Azubi } from './azubi';

describe('Azubi', () => {
  let component: Azubi;
  let fixture: ComponentFixture<Azubi>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Azubi]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Azubi);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
