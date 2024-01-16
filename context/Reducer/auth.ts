import { State } from "..";
import { ActionType } from "./index";

const functionAuthReducer = (state: State, action: ActionType) => {
  switch (action.type) {
    case "SIGN_IN":
      return {
        ...state,
        userProfile: {
          ...action.payload,
        },
        isAuthenticated: action.payload.isAuthenticated
      };
    case "SIGN_UP":
      return {
        ...state,
        userProfile: {
          ...action.payload,
        },
        isAuthenticated: action.payload.isAuthenticated
      };
  }
};

export default functionAuthReducer;
