import { TestBed } from '@angular/core/testing';
import { ControlPanelComponent } from './control-panel.component';
import { GeneratorService } from '../../../../core/services/generator.service';

describe('ControlPanelComponent — numeric edit clamping (UI-002)', () => {
  let component: ControlPanelComponent;
  let service: GeneratorService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ControlPanelComponent],
    }).compileComponents();
    const fixture = TestBed.createComponent(ControlPanelComponent);
    component = fixture.componentInstance;
    service = TestBed.inject(GeneratorService);
    await fixture.whenStable();
  });

  it('clamps a typed 100px border radius to the slider max of 80', () => {
    component.startEdit('borderRadius', service.state().borderRadius, 1);
    component.tempValue.set(100);
    component.saveEdit('borderRadius', 1);
    expect(service.state().borderRadius).toBe(80);
  });

  it('clamps a typed negative border radius to the slider min of 0', () => {
    component.startEdit('borderRadius', service.state().borderRadius, 1);
    component.tempValue.set(-20);
    component.saveEdit('borderRadius', 1);
    expect(service.state().borderRadius).toBe(0);
  });

  it('keeps an in-bounds border radius unchanged', () => {
    component.startEdit('borderRadius', service.state().borderRadius, 1);
    component.tempValue.set(45);
    component.saveEdit('borderRadius', 1);
    expect(service.state().borderRadius).toBe(45);
  });
});
