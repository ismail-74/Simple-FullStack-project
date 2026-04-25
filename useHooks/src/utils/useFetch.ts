
import {useEffect,useState} from 'react'

const useFetch = (url:string)=>{
    const [data,setData] = useState(null)
    const [loading,setLoading] = useState(true)
    const [error,setError] = useState(null)

    useEffect(()=>{
        const fetchData = async()=>{
            try{
                const response = await fetch(url)
                if(!response.ok){
                    throw new Error("failed to fetch data")
                }
                const result = await response.json()
                setData(result)
            }catch(err:any){
                setError(err.message)
            }finally{
                setLoading(false)
            }
        }
        fetchData()
    },[url])
    return {data,loading,error}
}

export default useFetch