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
      };
    case "SIGN_UP":
      return {
        ...state,
        userProfile: {
          ...action.payload,
        },
      };
  }
};

export default functionAuthReducer;
