import {
    downloadFilePostEmailEndPoint,
    getAllFilePostEndPoint,
    searchFilesEndPoint,
    getFilePostByIdEndPoint,
} from "../../api";

import { notification } from "antd";

export const files = {
    allFilePosts: [],
    countFilePosts: 0,
}

export const filesFunctionsProvider = (state:any ,dispatch:any) => {

    const getAllFilePost = async () => {
        // yield put(homeActions.setLoading(true));

        try {
            const response = await getAllFilePostEndPoint();

            if (response.status === 200) {
                dispatch({ type: 'SET_FILES', payload: {files:response.data, count:0} })
            }
        } catch (error) {
            console.log(error)
            notification.error({
                message: "ERROR:",
                description: error?.response?.data?.msg,
            });
        } 
    }

    const downloadFilePostEmail = async (data) => {
    
        // yield put(homeActions.setLoading(true));
    
        try {
            const response = await downloadFilePostEmailEndPoint(data);
    
            if (response.status === 200) {
    
                if (data.callback) {
                    data.callback();
                }
    
                // notification.success({
                //     message: "Email send succesfully!!",
                // });
            }
        } catch (error) {
            console.log(error)
            notification.error({
                message: "ERROR:",
                description: error?.response?.data?.msg,
            });
        } 
    }

    const searchFilesPost = async ({ payload }) => {
      
        try {
          const response = await searchFilesEndPoint({ ...payload });
      
          if (response.status === 200) {
            dispatch({ type: 'SET_FILES', payload: {
                files: response.data.filesPost,
                count: response.data.count
            }})
          }
        } catch (error) {
          console.log(error);
          const { msg } = error?.response?.data || {};
          dispatch({ type: 'SET_ERROR', payload: msg })
        } finally {
        //   yield put(homeActions.setLoading(false));
        }
    }

    const getFilesPostById = async (payload) => {
        try {
            const response:any = await getFilePostByIdEndPoint(payload.id);
        
            if (response.status === 200) {
                var fileURL = window.URL.createObjectURL(new Blob([response.data], { type: 'application/pdf' }));
                var fileLink = document.createElement('a');
          
                fileLink.href = fileURL;
                fileLink.setAttribute('download', `file.pdf`);
                document.body.appendChild(fileLink);
          
                fileLink.click();
                document.body.removeChild(fileLink);
                window.URL.revokeObjectURL(fileURL);
                if(payload.callback){
                    payload.callback()
                }
            }
          } catch (error) {
            console.log(error);
            const { msg } = error?.response?.data || {};
            dispatch({ type: 'SET_ERROR', payload: msg })
          } finally {
          //   yield put(homeActions.setLoading(false));
          }
    }

  return {
    getAllFilePost,
    getFilesPostById,
    downloadFilePostEmail,
    searchFilesPost,
  }
}
