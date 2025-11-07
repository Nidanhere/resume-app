// import baseUrl from "./baseurl"
// import commonAPI from "./commonAPI"

// // addResumeAPI - POST
// export const addResumeAPI=async(resume)=>{
//     return await commonAPI('POST',`${baseUrl}/resumes`,resume)
// }

// // editResumeAPI -PUT
// export const editResumeAPI=async(id,resume)=>{
//     return await commonAPI('PUT',`${baseUrl}/resume/${id}`,resume)
// }

// // addDownloadHistoryAPI - POST
// export const addDownloadHistoryAPI=async(resume)=>{
//     return await commonAPI('POST',`${baseUrl}/history`,resume)
// }

// // getHistoryAPI 
// export const getHistoryAPI=async()=>{
//     return await commonAPI('GET',`${baseUrl}/history`,{})
// }

// // deleteHistoryAPI 
// export const deleteHistoryAPI=async(id)=>{
//     return await commonAPI('DELETE',`${baseUrl}/history${id}`,{})
// }

import commonAPI  from "./commonAPI"
import baseUrl from "./baseUrl"


export const addResumeAPI=async(resume)=>{
    return await commonAPI('POST',`${baseUrl}/resumes`,resume)
}

// edit resume
export const editResumeAPI=async(id,resume)=>{
    return await commonAPI('PUT',`${baseUrl}/resumes/${id}`,resume)
}

// add to history
export const addHistoryAPI=async(resume)=>{
    return await commonAPI('POST',`${baseUrl}/history`,resume)
}
// gethistory
export const getHistoryAPI=async()=>{ 
    return await commonAPI('GET',`${baseUrl}/history`,{})
}

// DELETE history
export const dltHistoryAPI=async(id)=>{
    return await commonAPI('DELETE',`${baseUrl}/history/${id}`,{})
}

export const getResumeAPI=async(id)=>{ 
    return await commonAPI('GET',`${baseUrl}/resumes/${id}`,{})
}