export const parseMpesaMessage = (message) => {
    if (!message) return null;

    // Regex patterns for standard M-Pesa messages
    // Example: QWE123456 Confirmed. Ksh1,500.00 sent to JOHN DOE on 27/11/24 at 5:30 PM.
    // Example: QWE123456 Confirmed. You have received Ksh1,500.00 from JOHN DOE on 27/11/24 at 5:30 PM.

    const patterns = {
        code: /^([A-Z0-9]{10})\s+Confirmed/i,
        amount: /Ksh([\d,]+\.?\d*)/i,
        date: /on\s+(\d{1,2}\/\d{1,2}\/\d{2,4})/i,
        senderReceived: /from\s+([A-Z\s]+)\s+on/i, // "received ... from NAME on"
        senderSent: /to\s+([A-Z\s]+)\s+on/i,       // "sent ... to NAME on"
    };

    const codeMatch = message.match(patterns.code);
    const amountMatch = message.match(patterns.amount);
    const dateMatch = message.match(patterns.date);
    const senderMatch = message.match(patterns.senderReceived) || message.match(patterns.senderSent);

    if (!codeMatch) return null; // Not a valid M-Pesa message

    let date = new Date().toISOString().split('T')[0];
    if (dateMatch) {
        // Convert DD/MM/YY to YYYY-MM-DD
        const parts = dateMatch[1].split('/');
        if (parts.length === 3) {
            const day = parts[0].padStart(2, '0');
            const month = parts[1].padStart(2, '0');
            let year = parts[2];
            if (year.length === 2) year = '20' + year;
            date = `${year}-${month}-${day}`;
        }
    }

    return {
        mpesaCode: codeMatch[1],
        amount: amountMatch ? amountMatch[1].replace(/,/g, '') : '',
        date: date,
        customerName: senderMatch ? senderMatch[1].trim() : '',
    };
};
