import { FC, useEffect, useReducer } from "react";

import { Context, Reducer } from "../.";
import {
  ObjectEvent,
  ObjectCouncil,
  ObjectChallenge,
  ObjectBlog,
  ObjectChannel,
  ObjectUserProfile,
  ObjectFiles,
  ObjectSpeakers,
  ObjectParraf,
  ObjectNext
} from "../../interfaces";
import { event, eventFunctionsProvider } from "./event";
import { council, councilFunctionsProvider } from "./council";
import { challenge, challengeFunctionsProvider } from "./challenge";
import { blog, blogFunctionsProvider } from "./blogs";
import { channel, channelFunctionsProvider } from "./channel";
import { userProfile, isAuthenticated, authFunctionsProvider } from "./auth";
import { userFunctionsProvider } from "./user";
import { files, filesFunctionsProvider } from "./files"
import { speakers, speakerFunctionsProvider } from "./speaker"
import { parraf, parrafFunctionsProvider } from "./parraf"
import { next, nextFunctionsProvider } from "./next"
import { category, categoryFunctionsProvider } from "./category";

export interface State {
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
  isAuthenticated: boolean;
}

const INITIAL_STATE: State = {
  event,
  council,
  challenge,
  blog,
  channel,
  userProfile,
  speakers,
  files,
  parraf,
  next,
  category,
  isAuthenticated
};

interface Props {
  children?: any;
}

export const Provider: FC<Props> = ({ children }) => {
  const [state, dispatch] = useReducer(Reducer, INITIAL_STATE);

  //event functions
  const { getChallenge } = challengeFunctionsProvider(state, dispatch);
  const { getAllChannel } = channelFunctionsProvider(state, dispatch);
  const { getOneParraf } = parrafFunctionsProvider(state, dispatch);
  const { getCategories } = categoryFunctionsProvider(state, dispatch);

  useEffect(() => {
    getChallenge();
    getAllChannel();
    getCategories();
    getOneParraf({type:'parrafHeader'});
    getOneParraf({type:'parrafFooter'});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Context.Provider
      value={{
        // State
        ...state,

        // Methods
        ...eventFunctionsProvider(state, dispatch),
        ...councilFunctionsProvider(state, dispatch),
        ...challengeFunctionsProvider(state, dispatch),
        ...blogFunctionsProvider(state, dispatch),
        ...channelFunctionsProvider(state, dispatch),
        ...authFunctionsProvider(state, dispatch),
        ...userFunctionsProvider(state, dispatch),
        ...filesFunctionsProvider(state, dispatch),
        ...speakerFunctionsProvider(state, dispatch),
        ...parrafFunctionsProvider(state, dispatch),
        ...nextFunctionsProvider(state, dispatch),
        ...categoryFunctionsProvider(state, dispatch),
      }}
    >
      {children}
    </Context.Provider>
  );
};
