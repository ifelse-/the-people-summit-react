async function fetchClient(method: any,url:any, ...otherParams:any) {

    const baseURL = process.env.NEXT_PUBLIC_API_SSR_SITUATION || 'http://localhost:3002/'

    const options = {
        ...otherParams,
        headers: {
            "Content-Type": "application/json",
            'Accept-Encoding': 'no-difference',
            'Something-Else': 'works fine',
        },
        method,
    }
    let response1:any;
    let status:any;

    try{

        response1 = await fetch(baseURL + url, options) 
        status = response1.status

        try{

            let response2:any = await response1.json()

            return {
                data:response2,
                status,
                ...response1
            }

        }catch(error){
            return {
                data: [],
                ...response1
            }
        }
    }catch(er){
        return {
            data: [],
            ...response1
        }
    }

}

export default fetchClient