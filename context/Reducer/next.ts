import { State } from "..";
import { ActionType } from "./index";

const functionNextReducer = (state: State, action: ActionType) => {
  switch (action.type) {
    case "SET_BUL_SIDE":
      return {
        ...state,
        next: {
          ...state.next,
          bulSideBar: action.payload.bul
        },
      };
  }
};

export default functionNextReducer;
