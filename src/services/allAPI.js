import commonAPI from "./commonAPI"
import ServerUrl from "./ServerUrl"

// resume add api-called by userinput,when finish btn clicked
export const addResumeAPI = async(resume)=>{
    return await commonAPI(`${ServerUrl}/resumes`,"POST",resume)
}
// get resume api-called from viewresume,when page load(),inside useEffect hook
export const getResumeAPI = async(id)=>{
    return await commonAPI(`${ServerUrl}/resumes/${id}`,"GET",{})
}
// update resume api
export const updateResumeAPI = async(id,resume)=>{
    return await commonAPI(`${ServerUrl}/resumes/${id}`,"PUT",resume)
}
// add history api
export const addHistoryAPI = async(history)=>{
    return await commonAPI(`${ServerUrl}/history`,"POST",history)
}
// get history api-called from history component, when page load(),inside useefffect hook
export const getHistoryAPI = async()=>{
    return await commonAPI(`${ServerUrl}/history`,"GET",{})
}
// remove history api
export const removeHistoryAPI = async(id)=>{
    return await commonAPI(`${ServerUrl}/history/${id}`,"DELETE",{})
}