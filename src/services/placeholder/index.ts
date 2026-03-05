import { fetcher } from "../../utils"
import { adapterPost } from "./adapter"

export const getPosts = async () => {
    const response = await fetcher('https://jsonplaceholder.typicode.com/posts')
    return adapterPost(await response.json())
}

export type Post = Awaited<ReturnType<typeof getPosts>>[number]
export type Posts = Awaited<ReturnType<typeof getPosts>>