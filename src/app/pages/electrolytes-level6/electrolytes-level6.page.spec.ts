import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { ElectrolytesLevel6Page } from './electrolytes-level6.page';

describe('ElectrolytesLevel6Page', () => {
  let component: ElectrolytesLevel6Page;
  let fixture: ComponentFixture<ElectrolytesLevel6Page>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ElectrolytesLevel6Page ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(ElectrolytesLevel6Page);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
