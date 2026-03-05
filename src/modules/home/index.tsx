import { useState } from "react"
import { getPosts, type Post, type Posts } from "../../services/placeholder"
import { Header } from "../common/header"
import { Table } from "../common/table"



export const HomePage = () => {

    const [posts, setPosts] = useState<Posts>([])

    const fetchPosts = async () => {
        const posts = await getPosts()
        setPosts(posts)
    }


    return (
        <div className="mx-auto w-10/12">
            <Header />
            <div className="join mt-2">
                <button onClick={fetchPosts} className="btn btn-primary btn-sm join-item">Fetch posts</button>
                <button onClick={() => setPosts([])} className="btn btn-secondary btn-sm join-item" >Clear posts</button>
            </div>

            {
                posts.length > 0 ?
                    <Table<Post>
                        headers={[
                            { key: 'title', title: 'Title' },
                            { key: 'body', title: 'Body' },
                        ]}
                        data={posts}
                        pageSize={5}
                    />
                    : <p>No hay nada que mostrar aun</p>
            }
        </div >
    )
}
