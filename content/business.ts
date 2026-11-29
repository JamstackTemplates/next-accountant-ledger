import config from '../site.config.json' with { type: 'json' };
import { parseOpeningHours } from '../lib/hours.ts';

export const practiceName = config.name;
export const practiceDescription = config.description;
export const publicEmail = "hello@next-accountant-ledger.jamstacks.net";
export const publicPhone: string = "01632 960 418";
export const serviceArea = "Yorkshire";

export const mapAddress = "Second floor, 21 High Petergate, York, YO1 7EN, GB";
export const openingSchedule = "Mo-Th 08:30–17:30; Fr 08:30–16:00";
export const openingHours = parseOpeningHours(openingSchedule);
