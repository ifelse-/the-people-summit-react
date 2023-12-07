import {
    getAllChannelsEndPoint
} from "../../api";

export const channel = {
    allChannels: [],
    totalChannels:[]
}


export const channelFunctionsProvider = (state:any ,dispatch:any) => {

    const getAllChannel = async () => {
        // yield put(homeActions.setLoading(true));
    
        try {
            const response = await getAllChannelsEndPoint();
    
            if (response.status === 200) {
                dispatch({ type: 'SET_CHANNELS', payload: {
                    rows:response.data.channels.rows,
                    count:response.data.channels.count
                } })
            }
        } catch (error) {
            console.log(error);
            // yield put(homeActions.setLoading(false));
        }
    }

  return {
    getAllChannel,
  }
}
