import axios from "axios"

const api = axios.create({
    baseURL: "https://jsonplaceholder.typicode.com" 
})


// to fetch the data old way:

// writing a function in order to fetch posts:

export const fetchPosts = () => {
    return api.get("/posts")
}

export const fetchRQPosts = async () => {
    const res = await api.get("/posts")
    return res.status == 200 ? res.data : []
}