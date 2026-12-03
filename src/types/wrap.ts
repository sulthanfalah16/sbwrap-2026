export interface YearlyStat {
  year: number;
  eventsTotal: number;
  eventsInti: number;
  eventsSamp: number;
  registrations: number;
  avgPerInti: number;
  uniqueParticipants: number;
  newRegistrations: number;
  returningRegistrations: number;
  returningPct: number;
  cohortSize: number;
  cohortReturned2x: number;
  cohortRetentionPct: number;
  cohortLoyal5x: number;
}

export interface LanguageStat {
  group: string;
  count: number;
}

export interface AcquisitionStat {
  channel: string;
  count: number;
}

export interface AwardWinner {
  name: string;
  metric: string;
}

export interface AwardCategory {
  id: string;
  title: string;
  criteria: string;
  winners: AwardWinner[];
  shortlist: string[];
}

export interface SummaryData {
  meta: {
    brand: string;
    edition: string;
    period: string;
    totalParticipants: number;
    totalRegistrations: number;
    totalEvents: number;
    intiEvents: number;
    sampinganEvents: number;
    avgPerIntiAllTime: number;
    returningPctAllTime: number;
    segments: {
      loyal5Plus: number;
      repeat2to4: number;
      oneTime: number;
    };
    phoneNormalizationNote: string;
  };
  yearly: YearlyStat[];
  languages2026: LanguageStat[];
  languagesAllTime: LanguageStat[];
  acquisition2026: AcquisitionStat[];
  highlights: {
    peakEventAllTime: {
      id: string;
      name: string;
      registrations: number;
    };
    closingEvent2026: {
      id: string;
      name: string;
      date: string;
      registrations: number;
      attended: number;
      attendanceRatePct: number;
    };
    sampingan2026: Array<{
      id: string;
      name: string;
      registrations: number;
    }>;
  };
  awards2026: AwardCategory[];
}

export interface Participant {
  idHash: string;
  displayName: string;
  cohortYear: number;
  yearsActive: number[];
  totalAll: number;
  totalInti: number;
  totalSamp: number;
  total2026: number;
  topGroup: string;
  languages: string[];
  persona:
    | "Soeka Legend"
    | "Loyal Regular"
    | "Rising Star"
    | "Repeat Explorer"
    | "Comeback Kid"
    | "Curious Traveler"
    | string;
  awards: string[];
  percentile: string;
  firstEvent: string;
  lastEvent: string;
}
