export const next = {
    bulSideBar: false
}

export const nextFunctionsProvider = (state:any ,dispatch:any) => {

    const setBulSideBar = async (bul) => {
        dispatch({ type: "SET_BUL_SIDE", payload: {
            bul
        }});
    }

  return {
    setBulSideBar,
  }
}
