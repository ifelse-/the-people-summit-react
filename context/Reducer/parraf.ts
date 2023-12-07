import { State } from "..";
import { ActionType } from "./index";

const functionParrafReducer = (state: State, action: ActionType) => {
  switch (action.type) {
    case "SET_PARRAF":
      return {
        ...state,
        parraf: {
          ...state.parraf,
          [action.payload.type]: action.payload.parraf
        },
      };
  }
};

export default functionParrafReducer;
