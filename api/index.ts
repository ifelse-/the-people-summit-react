import { signIn, signUp, check } from "./module/auth";

import {
  getAllEvents,
  getEvent,
  updateEventStatusFromAPI,
  updateEventFromAPI,
  createChannelEvent,
  getChannelEvents,
  getLiveEventFromAPI,
  deleteEvent,
  updateChannelEvent,
  updateEventUserAssistenceFromAPI,
  claimEventCredit,
  claimEventAttendance,
  getAllEventsChannelsEndPoint,
  verifySuscribedUserEndPoint,
  suscriptionSendingBlueEndPoint,
  getIdBoxesGridEndPoint,
  sendInvite,
  addToMyEventListFromAPI,
  removeFromMyEventListFromAPI,
  contactNextEndPoint,
  getEventForSlug,
  getEventForId,
} from "./module/event";

import { getCouncilMembersFromAPI, getCouncilEvents } from "./module/council";

import {
  addParrafEndPoint,
  getAllParrafEndPoint,
  getOneParrafEndPoint,
  deleteParrafEndPoint,
  editParrafEndPoint,
} from "./module/parraf";

import { getChallengeEndPoint } from "./module/challenge";

import {
  searchBlogPostEndPoint,
  getAllBlogPostEndPoint,
  getBlogPostEndPoint,
  getBlogPostBySlugEndPoint,
  updateBlogPostEndPoint,
  getImagesCargEndPoint,
} from "./module/blogs";

import { getAllChannelsEndPoint } from "./module/channel";

import { getUserFromId, attendToGlobalConferenceEndPoint, registerConference } from "./module/user";

import {
  downloadFilePostEmailEndPoint,
  getAllFilePostEndPoint,
  getFilePostBySlugEndPoint,
  searchFilesEndPoint,
  getFilePostByIdEndPoint,
} from "./module/files";

import {
  getAllSpeakersFromAPI,
  getAllPanelSpeakersAdminEndPonit,
  getAllPanelsOfOneUserEndPoint,
  addedToPersonalAgendaEndPoint,
} from "./module/speakers"

import {
  getCategoriesEndPoint
} from "./module/category"

export {
  //files
  searchFilesEndPoint,
  downloadFilePostEmailEndPoint,
  getAllFilePostEndPoint,
  getFilePostBySlugEndPoint,
  getFilePostByIdEndPoint,

  //auth
  signIn,
  signUp,
  check,

  //parraf
  addParrafEndPoint,
  getAllParrafEndPoint,
  getOneParrafEndPoint,
  deleteParrafEndPoint,
  editParrafEndPoint,

  //events
  getAllEvents,
  contactNextEndPoint,
  getEvent,
  updateEventStatusFromAPI,
  updateEventFromAPI,
  createChannelEvent,
  getChannelEvents,
  getLiveEventFromAPI,
  deleteEvent,
  updateChannelEvent,
  updateEventUserAssistenceFromAPI,
  claimEventCredit,
  claimEventAttendance,
  getAllEventsChannelsEndPoint,
  verifySuscribedUserEndPoint,
  suscriptionSendingBlueEndPoint,
  getIdBoxesGridEndPoint,
  sendInvite,
  addToMyEventListFromAPI,
  removeFromMyEventListFromAPI,
  getEventForSlug,
  getEventForId,

  //council
  getCouncilMembersFromAPI,
  getCouncilEvents,

  //challenge
  getChallengeEndPoint,

  //blogs
  searchBlogPostEndPoint,
  getAllBlogPostEndPoint,
  getBlogPostEndPoint,
  getBlogPostBySlugEndPoint,
  getImagesCargEndPoint,
  updateBlogPostEndPoint,

  //channel
  getAllChannelsEndPoint,

  //user
  getUserFromId,
  attendToGlobalConferenceEndPoint,
  registerConference,

  //speakers
  getAllSpeakersFromAPI,
  getAllPanelSpeakersAdminEndPonit,
  getAllPanelsOfOneUserEndPoint,
  addedToPersonalAgendaEndPoint,

  //category
  getCategoriesEndPoint,
};
