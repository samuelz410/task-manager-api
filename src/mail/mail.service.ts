// src/mail/mail.service.ts
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';

@Injectable()
export class MailService {
  private transporter;

  constructor(config: ConfigService) {
    this.transporter = nodemailer.createTransport({
      host: config.getOrThrow('SMTP_HOST'),
      port: Number(config.get('SMTP_PORT') ?? 587),
      secure: false,
      auth: {
        user: config.getOrThrow('SMTP_USER'),
        pass: config.getOrThrow('SMTP_PASS'),
      },
    });
  }

  async sendWelcomeEmail(to: string, name: string) {
    return this.transporter.sendMail({
      from: 'Task Manager <no-reply@example.com>',
      to,
      subject: 'Welcome to Task Manager',
      text: `Hello ${name}, your account is ready.`,
      html: `<h2>Welcome, ${name}!</h2><p>Your account is ready.</p>`,
    });
  }
}