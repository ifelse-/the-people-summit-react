import {
    getChallengeEndPoint
} from "../../api";

export const challenge = {
    challenges: [],
}

export const challengeFunctionsProvider = (state:any ,dispatch:any) => {

    const getChallenge = async () => {
        // yield put(homeActions.setLoading(true));
    
        try {
            const response = await getChallengeEndPoint();
    
            if (response.status === 200) {
                dispatch({ type: 'SET_CHALLENGES', payload: response.data.challenge })
            }
        } catch (error) {
            console.log(error);
            // yield put(homeActions.setLoading(false));
        }
    }

  return {
    getChallenge,
  }
}
