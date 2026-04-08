const { google } = require('googleapis');
const nodemailer = require('nodemailer');

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  try {
    const { name, age, problem, date, slot } = JSON.parse(event.body);

    // 1. Setup Google Calendar Auth
    // The key should be a stringified JSON from Google Cloud Service Account
    const auth = new google.auth.GoogleAuth({
      credentials: JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT_KEY),
      scopes: ['https://www.googleapis.com/auth/calendar.events'],
    });

    const calendar = google.calendar({ version: 'v3', auth });
    
    // Define time windows for slots
    const times = {
      'Morning (09:00 - 12:00)': { start: '09:00:00', end: '12:00:00' },
      'Afternoon (01:00 - 04:00)': { start: '13:00:00', end: '16:00:00' },
      'Evening (05:00 - 08:00)': { start: '17:00:00', end: '20:00:00' }
    };

    const period = times[slot] || times['Morning (09:00 - 12:00)'];

    // 2. Create Calendar Event
    const calendarEvent = {
      summary: `Dental Appt: ${name} (${slot})`,
      description: `Patient Age: ${age}\nProblem: ${problem}`,
      start: {
        dateTime: `${date}T${period.start}`,
        timeZone: 'Asia/Kolkata',
      },
      end: {
        dateTime: `${date}T${period.end}`,
        timeZone: 'Asia/Kolkata',
      },
      attendees: [{ email: 'atish3477@gmail.com' }],
    };

    await calendar.events.insert({
      calendarId: 'primary',
      resource: calendarEvent,
    });

    // 3. Send Notification Email
    // Using nodemailer (requires GMAIL_USER and GMAIL_PASS Env Vars in Netlify)
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_PASS, // Use App Password for Gmail
      },
    });

    const mailOptions = {
      from: process.env.GMAIL_USER,
      to: 'atish3477@gmail.com',
      subject: `New Dental Appointment Request: ${name}`,
      text: `A new booking has been made:\n\nName: ${name}\nAge: ${age}\nDate: ${date}\nSlot: ${slot}\nProblem: ${problem}`,
    };

    await transporter.sendMail(mailOptions);

    return {
      statusCode: 200,
      body: JSON.stringify({ message: 'Appointment created successfully' }),
    };
  } catch (error) {
    console.error('Final Function Error:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: error.message }),
    };
  }
};
