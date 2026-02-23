import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { ParathyroidLevel2Page } from './parathyroid-level2.page';

describe('ParathyroidLevel2Page', () => {
  let component: ParathyroidLevel2Page;
  let fixture: ComponentFixture<ParathyroidLevel2Page>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ParathyroidLevel2Page ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(ParathyroidLevel2Page);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
