import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class ContactComponent {
  contactInfo = [
    { label: 'Phone', value: '+91 98765 43210' },
    { label: 'Email', value: 'hello@arudhraenterprises.in' },
    { label: 'Location', value: 'Hyderabad, India' },
    { label: 'Hours', value: 'Mon - Sun, 9:00 AM - 8:00 PM' }
  ];

  form = {
    name: '',
    email: '',
    company: '',
    message: ''
  };

  submitted = false;

  onSubmit(event: Event): void {
    event.preventDefault();

    const isValid = this.form.name.trim() && this.form.email.trim() && this.form.message.trim();

    if (!isValid) {
      this.submitted = false;
      return;
    }

    const subject = encodeURIComponent('New enquiry from website');
    const body = encodeURIComponent(
      `Name: ${this.form.name}\n` +
      `Email: ${this.form.email}\n` +
      `Company: ${this.form.company || 'N/A'}\n\n` +
      `Message:\n${this.form.message}`
    );

    const mailtoLink = `mailto:prasadnani1997@gmail.com?cc=${encodeURIComponent(this.form.email)}&subject=${subject}&body=${body}`;
    window.location.href = mailtoLink;

    this.submitted = true;
    console.log('Enquiry submitted:', this.form);

    this.form = {
      name: '',
      email: '',
      company: '',
      message: ''
    };
  }
}
