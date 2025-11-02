import { commonAPI } from "./commonAPI";
import { serverURL } from "./serverURL";


// add resume : POST, reqBody
export const addResumeAPI = async(reqBody)=>{
    return await commonAPI("post",`${serverURL}/resumes`,reqBody)
}

// add history : POST, reqBody
export const addResumeHistoryAPI = async(reqBody)=>{
    return await commonAPI("post",`${serverURL}/history`,reqBody)
}

// get history : GET, ""
export const gettHistoryAPI = async()=>{
    return await commonAPI("get",`${serverURL}/history`,"")
}

// delete history : GET, ""
export const deleteHistoryAPI = async(id)=>{
    return await commonAPI("delete",`${serverURL}/history/${id}`,"")
}

//get a resume from history
// get history : GET, ""
export const getAResumeAPI = async(id)=>{
    return await commonAPI("get",`${serverURL}/history/${id}`,"")
}

// update a resume : put, ""
export const updateResumeAPI = async(id,reqBody)=>{
    return await commonAPI("put",`${serverURL}/history/${id}`,reqBody)
}