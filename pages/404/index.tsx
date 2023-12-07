import React, { useEffect } from "react";

export default function Custom404(){

    useEffect(() => {
        window.location.href = `${process.env.NEXT_PUBLIC_APP_APP_DOMAIN}${window.location.pathname}${window.location.search}`;
    },[])

    return (<div>wait...</div>)
  
}
