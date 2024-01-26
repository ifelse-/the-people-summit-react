export interface ObjectUserProfile {
  firstName: string;
  lastName: string;
  company: string;
  abbrName: string;
  email: string;
  img: null | string;
  about: string;
  role: string;
  titleProfessions: string;
  topicsOfInterest: Array<string>;
  personalLinks: object;
  language: string;
  timezone: string;
  completed: boolean;
  percentOfCompletion: number;
  id: number | string;
  memberShip: string;
  registerConference2023: any;
  registerConference2024: any;
}
