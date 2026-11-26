import { Component } from '@angular/core';
import { AppointmentService } from '../appointment.service';
import { Appointment } from '../appointment';

@Component({
  selector: 'app-appointment',
  templateUrl: './appointment.component.html',
  styleUrls: ['./appointment.component.css']
})
export class AppointmentComponent {
  appointments: Appointment[] = [];
  constructor(private appointmentService: AppointmentService) { }
  getAppointments() {
    this.appointmentService.getAppointments().subscribe(data => {
      this.appointments = data;
    })
  }
}
