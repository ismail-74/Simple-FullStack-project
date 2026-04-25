import type { User } from "../utils/data"


const BASE_URL = "http://localhost:3000/students"



export const fetchStudents = async ()=>{
   try{
        const response = await fetch(BASE_URL)
        const data = response.json()
        if (!response.ok){
            throw new Error(`${response.statusText}:${response.status}`)
        }
        return data
   }catch(err){
        throw err
   }
   
}


export const createStudent = async(data:User)=>{
    try{
        const response = await fetch(BASE_URL,{
        method:"post",
        body:JSON.stringify(data),
        headers:{
            "Content-Type":"application/json"
        }
    })
    const postData = await response.json()

    if(!response.ok){
        throw new Error(`${response.statusText}:${response.status}`)
    }
    return postData


    }catch(err: any){
        throw new err;
    }



    
    

}