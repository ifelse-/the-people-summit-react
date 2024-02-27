import { createContext } from "react";
import {
  ObjectEvent,
  ObjectCouncil,
  ObjectChallenge,
  ObjectBlog,
  ObjectChannel,
  ObjectUserProfile,
  ObjectFiles,
  ObjectParraf,
  ObjectNext,
  ObjectSpeakers,
} from "../../interfaces";

interface ContextProps {
  // State Event
  event: ObjectEvent;
  council: ObjectCouncil;
  challenge: ObjectChallenge;
  blog: ObjectBlog;
  channel: ObjectChannel;
  userProfile: ObjectUserProfile;
  files: ObjectFiles;
  speakers: ObjectSpeakers;
  parraf: ObjectParraf;
  next: ObjectNext;
  category: any;
  isAuthenticated: any;

  // Methods Nexts
  setBulSideBar: (data: any) => any;

  // Methods Event
  getAllEvent: () => any;
  getEventSaga: (data: any) => any;
  getAllEventsChannelsSagas: (data: any) => any;
  getLiveEventSaga: () => any;
  updateEventStatus: (data: any) => any;
  updateEvent: (data: any) => any;
  updateEventUserAssistenceSagas: (data: any) => any;
  createChannelEventSaga: (data: any) => any;
  getChannelEventsSaga: (data: any) => any;
  deleteEventSaga: (data: any) => any;
  updateChannelEventSaga: (data: any) => any;
  claimEventCreditSaga: (data: any) => any;
  claimEventAttendanceSaga: (data: any) => any;
  verifySuscribedUser: (data: any) => any;
  suscriptionSendingBlue: (data: any) => any;
  getIdBoxGridSagas: (data: any) => any;
  sendEmailInviteSagas: (data?: any) => any;
  addToMyEventList: (data: any) => any;
  removeFromMyEventList: (data: any) => any;
  contact: (data: any) => any;

  //Methods parraf
  setChangesParraf: (data: any) => any;
  addParraf: (data: any) => any;
  getOneParraf: (data: any) => any;
  editParraf: (data: any) => any;

  // Methods Council
  getCouncilMember: () => any;
  getAllCouncilEvents: () => any;

  // Methods Challenge
  getChallenge: () => any;

  // Methods Blogs
  searchBlogPost: (data: any) => any;
  getAllBlogPost: (data: any) => any;
  updateBlogPost: (blogPostId: any, data: any) => any;
  getImagesCarg: (data: any) => any;

  // Methods Channel
  getAllChannel: () => any;

  // Methods Auth
  login: (data: any) => any;
  signup: (data: any) => any;
  checkSession: (data: any) => any;
  logOut: () => any;
  registerConference2024: () => any;

  // Methods User
  getUser: () => any;
  attendToGlobalConference: () => any;

  // Methods Files
  getAllFilePost: () => any;
  downloadFilePostEmail: (data: any) => any;
  searchFilesPost: (data: any) => any;
  getFilesPostById: (data: any) => any;

  //Methods Speakers
  getAllPanelsOfOneUser: (userId: any, type: any, idConferenceRelation?: string, externalSpeaker?: any) => any;
  addedToPersonalAgenda: (data:any) => any;
  getAllPanelSpeakers: (data:any) => any;
  getAllSpeakers: (data?:any) => any;

  ///Methods Categories
  getCategories: () => any;
}

export const Context = createContext({} as ContextProps);
