/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { useEffect, useState } from 'react'
import Navbar from '../components/navbar'
import Sidebar from '../components/sidebar'
import Post from '../components/post';

function About() {
    const [posts, setPosts] = useState<any | null>([]);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const getPosts = async () => {
            try {
                const response = await fetch('https://jsonplaceholder.typicode.com/posts');
                if (!response.ok) throw new Error('Failed to fetch');

                // 3. Type the JSON result
                const data = await response.json();
                setPosts(data);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Unknown error');
            }
        };

        getPosts();
    }, []);


    return (
        <>
                    <Navbar />
            <div className='flex space-x-5'>
                <div className=''>

                    <Sidebar />
                </div>
                <div className='mt-36'>
                    {error && <p style={{ color: 'red' }}>{error}</p>}
                    <ul>
                        {posts.slice(0, 5).map((post:any) => (
                            <li key={post.id}>{post.title}</li>
                        ))} 
                    </ul>


                    <div>
                        <Post />
                        <Post />
                        <Post />
                        <Post />
                        <Post />
                        <Post />
                        <Post />
                    </div>
                </div>
            </div>

        </>
    )
}

export default About
