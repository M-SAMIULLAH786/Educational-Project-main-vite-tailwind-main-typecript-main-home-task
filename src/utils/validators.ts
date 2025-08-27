export function isValidEmail(email: string): boolean {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email.trim());
}

export function isValidGmail(email: string): boolean {
    if (!isValidEmail(email)) return false;
    return email.toLowerCase().endsWith('@gmail.com');
}