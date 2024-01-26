export interface SpeakerProps {
  isModerator?: boolean;
  isKeynote?: boolean;
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  username: null | string; // nullable
  role: "user" | "mentor" | "mentee" | "councilMember" | string; // union type
  company: string;
  location: string;
  city: string;
  about: string;
  titleProfessions: string;
  proficiencyLevel: null | string; // nullable
  topicsOfInterest: string[];
  personalLinks: {
    linkedin: string;
  };
  languages: string[];
  timezone: string;
  completed: boolean;
  percentOfCompletion: number;
  abbrName: string;
  img: string;
  memberShip: "premium" | string; // union type
  events: (number | null)[]; // array of nullable numbers
  mentor: null | any; // nested type with self-reference
  mentee: null | any; // nested type with self-reference
  subscription_startdate: null | Date; // nullable date
  subscription_enddate: null | Date; // nullable date
  external_payment: number;
  attended: {
    [key: string]: string; // key-value pairs with string keys and string values
  };
  isOpenReceivingEmail: number;
  followChannels: string[];
  channel: number;
  channelsSubscription: boolean;
  channelsSubscription_startdate: null | Date; // nullable date
  channelsSubscription_enddate: null | Date; // nullable date
  attendedToConference: number;
  sessions: any[]; // any type for now, since precise info is missing
  resumeFileName: string;
  resumeUrl: string;
  recentJobLevel: string;
  recentWorkArea: string[];
  sizeOfOrganization: string;
  councilMember: boolean;
  isBusinessPartner: "accept" | "reject" | string; // union type
  bonfires: any[]; // any type for now, since precise info is missing
  pointsConferenceLeaderboard: number;
  addedFirstSession: boolean;
  sessionsJoined: string[];
  isOnline: boolean;
  isSponsor: boolean;
  recruiterSubscription: boolean;
  recruiterSubscription_startdate: null | Date; // nullable date
  recruiterSubscription_enddate: null | Date; // nullable date
  acceptTermsConditionGConference: boolean;
  acceptedForBlogPostUser: boolean;
  viewRulesGConference: boolean;
  dateSendEmailTermsConditionGConference: null | Date; // nullable date
  matchedCount: number;
  isAdvertiser: boolean;
  advertiserSubscriptionDate: null | Date; // nullable date
  projectXFreeTrialAvailability: boolean;
  isExpertCouncilAdmin: boolean;
  speakersAuthorization: "accepted" | "rejected" | string; // union type
  advertisementCredits: number;
  partnersManual: null | string; // nullable string
  registerConference2023: boolean;
  registerConference2024: boolean;
  simulationSprintsAvailable: number;
  receiveCommunityNotification: boolean;
  dateRenewInvitationEmail: string;
  codeSession: string;
  countEmailsSend: number;
  lastDateSignOut: string;
  limitDatePopUp: string;
  suscriptioncodeverify: string;
  bulPopup: boolean;
  arrayControlIdsMyLearning: string[];
  arrayControlIdsEvents: string[];
  hrLoad: boolean;
  suscribeSendingBlue: boolean;
  isPendingCouncil: string;
  isMentoringMember: "accepted" | "rejected" | string; // union type
  connectionsLimitMentoring: number;
  dateLimitMentoring: null | Date; // nullable date
  mentorGoals: {
    [key: string]: string; // key-value pairs with string keys and string values
  };
  menteeGoals: {
    [key: string]: string; // key-value pairs with string keys and string values
  };
  createdAt: Date;
  updatedAt: Date;
}
