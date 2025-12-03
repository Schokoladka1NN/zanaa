import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ausbilder } from './ausbilder';

describe('Ausbilder', () => {
  let component: Ausbilder;
  let fixture: ComponentFixture<Ausbilder>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ausbilder]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ausbilder);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
