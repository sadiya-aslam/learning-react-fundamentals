import { useEffect,useState } from "react";

export default function(key,initialValue){
    const[value,setValue]=useState(()=>{
       const savedValue= JSON.parse(localStorage.getItem(key))|| initialValue
       return savedValue
    })

    useEffect(()=>{
        localStorage.setItem(key,JSON.stringify(value))
    },[key,value])
    
    return [value,setValue]
}