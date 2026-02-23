import convertToICalendar from '@ohjelmistokehitys/calendar-converter';
import { Calendar } from '@ohjelmistokehitys/calendar-converter/build/types';
import { Hono } from 'hono';

const CALENDAR_URL = "https://lukkarit.haaga-helia.fi/rest/realization/";

const app = new Hono();

app.get('/', (c) => {
  return c.text('It works!');
});

app.get('/course/:code', async (c) => {
  const code = c.req.param('code');
  const response = await fetch(CALENDAR_URL + code);

  if (!response.ok) {
    throw new Error(`Invalid response: ${response.statusText}`);
  }

  const json = await response.json<Calendar>();
  const ical = convertToICalendar(json);

  return c.text(ical);
});


export default app;
