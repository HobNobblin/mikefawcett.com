import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { of } from 'rxjs';

import { ContactComponent } from './contact.component';
import { MikefawcettComApiService } from '../_services/mikefawcett-com-api.service';

describe('ContactComponent', () => {
  let component: ContactComponent;
  let fixture: ComponentFixture<ContactComponent>;
  let api: jasmine.SpyObj<MikefawcettComApiService>;

  beforeEach(waitForAsync(() => {
    api = jasmine.createSpyObj('MikefawcettComApiService', ['sendContactMessage']);
    api.sendContactMessage.and.returnValue(of(null));

    TestBed.configureTestingModule({
      imports: [ ReactiveFormsModule ],
      declarations: [ ContactComponent ],
      providers: [ { provide: MikefawcettComApiService, useValue: api } ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ContactComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should not send an incomplete form', () => {
    component.sendMessage();
    expect(api.sendContactMessage).not.toHaveBeenCalled();
    expect(component.success).toBeFalse();
  });

  it('should send a complete form', () => {
    const message = { name: 'Test', phone: '555-0100', email: 'test@example.com', message: 'Hello' };
    component.messageForm.setValue(message);
    component.sendMessage();
    expect(api.sendContactMessage).toHaveBeenCalledWith(message);
    expect(component.success).toBeTrue();
  });
});
