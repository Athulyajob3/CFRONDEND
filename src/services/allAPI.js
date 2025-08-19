 import { serverURL } from "./serverURL"
import { commonAPI } from "./commonAPI"
import { Await } from "react-router-dom"


//1.add resume details to the server - POST -req boby
export const addResumeAPI =async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/resumes`,reqBody)
}

//2.history added to the server - post, reqbody
export const addResumeHistoryAPI =async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/history`,reqBody)
}

//3.history added to the server - get
export const getResumeHistoryAPI =async(reqBody)=>{
    return await commonAPI('get',`${serverURL}/history`,"")
}

//4.history added to the server - delete, 
export const deleteResumeHistoryAPI =async(id)=>{
    return await commonAPI('delete',`${serverURL}/history/${id}`,"")
}

//5.history added to the server - get,  ""
export const getResumeEditHistoryAPI =async(id)=>{
    return await commonAPI('get',`${serverURL}/history/${id}`,"")
}

//6.edit resume history - put, reqBody
export const updateHistoryAPI =async(id,reqBody)=>{
    return await commonAPI('put',`${serverURL}/history/${id}`,reqBody)
}