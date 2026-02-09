import { authenticator } from 'otplib';

export function generateToken(secret: string): string {
    return authenticator.generate(secret);
}
