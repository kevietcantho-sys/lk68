import { Injectable } from '@nestjs/common';
import handlebars from 'handlebars'
import fs from "fs";
import { ISendMailOptions, MailerService } from '@nestjs-modules/mailer';
import path from 'path';

@Injectable()
export class MailService {

  constructor(private mailerService: MailerService) {}

  async sendEmail(to: string, subject: string, text: string) {
    const options: ISendMailOptions = {
      to,
      subject,
      text,
    }
    return this.mailerService.sendMail(options)
  }

  async sendOTP(to: string, OTP: string) {
    const template = handlebars.compile(fs.readFileSync(path.join(__dirname, '../assets/template/OTP.html'), 'utf8'));
    const html = template({ OTP: OTP });
    const subject = 'Your OTP';
    const options: ISendMailOptions = {
      to,
      subject,
      html,
    }
    return this.mailerService.sendMail(options)
  }

}
