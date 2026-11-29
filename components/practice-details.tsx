import type { ReactNode } from 'react';
import { AddressLine, AddressNote, BusinessHours, HoursRow, OfficeAddress } from './business-details';

export const practiceAddress: ReactNode = (
  <OfficeAddress>
    <AddressLine>Second floor, 21 High Petergate</AddressLine>
    <AddressLine>York YO1 7EN</AddressLine>
    <AddressNote>Two minutes' walk from the west front of York Minster.</AddressNote>
  </OfficeAddress>
);

export const practiceHours: ReactNode = (
  <BusinessHours>
    <HoursRow days="Monday–Thursday">08:30–17:30</HoursRow>
    <HoursRow days="Friday">08:30–16:00</HoursRow>
    <HoursRow days="Saturday–Sunday">Closed</HoursRow>
  </BusinessHours>
);
