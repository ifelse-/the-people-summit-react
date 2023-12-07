import {
    addParrafEndPoint,
    getOneParrafEndPoint,
    editParrafEndPoint,
} from "../../api";
import { PAGE_START } from "../../enum";

export const parraf = {
  parrafHome: {},
  parrafCommunity: {},
  parrafLearningPrograms: {},
  parrafEvents: {},
  parrafResources: {},
  parrafPricing: {},
  parrafBlog: {},
  parrafContact: {},
  parrafHeader: {},
  parrafFooter: {},
  parrafFirstPicture: {},
  parrafSeconfPicture: {},
}

export const parrafFunctionsProvider = (state:any ,dispatch:any) => {

    const addParraf = async (payload) => {
        const { parraf } = payload
      
        try {

          const response:any = await addParrafEndPoint(parraf);
      
          if (response.status === 200) {
      
            const { parrafCreate } = response.data;
      
            if (payload.callback) {
              payload.callback();
            }
      
          }
        } catch (error) {
          console.log(error)
        }
    }
      
    const getOneParraf = async ( payload ) => {
      
        const { type } = payload
      
        try {
          
          const response:any = await getOneParrafEndPoint(type);

          if (response.status === 200) {

            const { parraf } = response.data;

            if(!parraf){

              const response2 = await addParrafEndPoint({
                visual: true,
                type: type,
                text: JSON.stringify(PAGE_START[type]),
              });

              if (response2.status === 200) {
      
                const { parrafCreate } = response2.data;
  
                dispatch({ type: "SET_PARRAF", payload: {
                  type,
                  parraf: parrafCreate
                }});
              }
              return 
            }

            dispatch({ type: "SET_PARRAF", payload: {
                type,
                parraf: parraf
            }});

            if (payload.callback) {
              payload.callback();
            }

          }
        } catch (error) {
          console.log(error)

        }
      
    }
      
    const editParraf = async ( payload ) => {
        const { parraf, type } = payload
      
        try {

          const response:any = await editParrafEndPoint(parraf);
      
          if (response.status === 200) {

            const { affectedRows } = response.data

            dispatch({ type: "SET_PARRAF", payload: {
              type,
              parraf: affectedRows[0]
            }});
      
            if (payload.callback) {
              payload.callback();
            }
    
          }
        } catch (error) {
          console.log(error)
        } 
    }

    const setChangesParraf = async (payload) => {
      try{
        dispatch({ type: "SET_PARRAF", payload: {
          type:payload.type,
          parraf:payload.parraf
      }});
      }catch(error){
        console.log(error)
      }
    }

  return {
    addParraf,
    getOneParraf,
    editParraf,
    setChangesParraf,
  }
}
