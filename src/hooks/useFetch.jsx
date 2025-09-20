import { useEffect, useState } from "react"

export function useFetch(url){
    const [data, setData] = useState(null)
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(false)
useEffect(()=>{
   
    
    const getData = async()=>{
        setLoading(true)
        try{
            const response = await fetch(url)
            if(!response.ok){
                throw new Error(response.status)
            }
            const comingData = await response.json();
            setData(comingData)
            setLoading(false)
        }
            catch(err){
                setError(err.message)
                setLoading(false)

            } }
            getData()
}, [url])

return {data, error, loading}

}
export default useFetch
