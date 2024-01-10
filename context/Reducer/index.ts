import { State } from "..";
import functionEventReducer from "./event";
import functionCouncilReducer from "./council";
import functionChallengeReducer from "./challenge";
import functionBlogReducer from "./blogs";
import functionChannelReducer from "./channel";
import functionAuthReducer from "./auth";
import functionFilesReducer from "./files"
import functionSpeakersReducer from "./speaker"
import functionParrafReducer from './parraf'
import functionNextReducer from "./next";
import functionCategoryReducer from "./category";

export type ActionType =
  | { type: "SET_ALL_PANELS_OF_ONE_USER"; payload: any }
  | { type: "SET_ALL_EVENTS_CHANNELS"; payload: any }
  | { type: "SET_EVENTS_CHANNELS"; payload: any }
  | { type: "SET_ALL_PANELS_USER"; payload: any }
  | { type: "SET_ALL_SPEAKERS"; payload: any }
  | { type: "SET_COUNCIL_MEMBERS"; payload: any }
  | { type: "SET_MY_LIVE_EVENTS"; payload: any }
  | { type: "SET_CHANNEL_EVENTS"; payload: any }
  | { type: "SET_COUNCIL_EVENTS"; payload: any }
  | { type: "SET_CHALLENGES"; payload: any }
  | { type: "SET_ALL_EVENT"; payload: any }
  | { type: "SET_MY_EVENTS"; payload: any }
  | { type: "SET_BUL_SIDE", payload: any }
  | { type: "SET_CHANNELS"; payload: any }
  | { type: "SET_CATEGORY", payload: any }
  | { type: "SET_BLOGPOST"; payload: any }
  | { type: "UPDATE_BOXES"; payload: any }
  | { type: "SET_LOADING"; payload: any }
  | { type: "SET_PARRAF"; payload: any }
  | { type: "SET_EVENT"; payload: any }
  | { type: "SET_ERROR"; payload: any }
  | { type: "SET_FILES"; payload: any}
  | { type: "SIGN_IN"; payload: any }
  | { type: "SIGN_UP"; payload: any }
  

const functionCase = (state: State, action: ActionType): State => {
  return {
    ...functionEventReducer(state, action),
    ...functionCouncilReducer(state, action),
    ...functionChallengeReducer(state, action),
    ...functionBlogReducer(state, action),
    ...functionChannelReducer(state, action),
    ...functionAuthReducer(state, action),
    ...functionFilesReducer(state,action),
    ...functionSpeakersReducer(state,action),
    ...functionParrafReducer(state,action),
    ...functionNextReducer(state,action),
    ...functionCategoryReducer(state,action),
  };
};

export const Reducer = (state: State, action: ActionType): State => {
  return functionCase(state, action);
};
