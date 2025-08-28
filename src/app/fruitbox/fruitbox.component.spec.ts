import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FruitboxComponent } from './fruitbox.component';

describe('FruitboxComponent', () => {
  let component: FruitboxComponent;
  let fixture: ComponentFixture<FruitboxComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FruitboxComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FruitboxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
