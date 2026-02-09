import { authenticator } from 'otplib';
import * as dotenv from 'dotenv';

dotenv.config();

const secret = process.env.TOTP_SECRET || '';

if (!secret) {
    console.error('TOTP_SECRET not found in .env file');
    process.exit(1);
}

const token = authenticator.generate(secret);
console.log('Current TOTP Token:', token);
console.log('Valid for 30 seconds');
