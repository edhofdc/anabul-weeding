
export interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export interface RSVPData {
  name: string;
  guests: number;
  status: 'hadir' | 'tidak_hadir';
  message: string;
}

export interface GuestInfo {
  name: string;
}
