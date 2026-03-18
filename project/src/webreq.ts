// import axios, { AxiosResponse } from "axios"
//or 
import axios from "axios";
import type { AxiosResponse } from "axios";

axios.get('https://example.com')
.then(response => {
    console.log(response.data);
})

interface Todo {
    userId : number,
    id : number, 
    title : string,
    completed : boolean
}