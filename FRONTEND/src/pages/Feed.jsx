import axios from 'axios';
import { useEffect, useState } from 'react';

const Feed = () => {

  const [posts, setPosts] = useState([
    {

    _id: "1", caption: "First Post", image: "https://ik.imagekit.io/m1tgvodj6/image_bVsceWx4v.jpg"
    },
    {

    _id: "2", caption: "Second Post", image: "https://ik.imagekit.io/m1tgvodj6/image_bVsceWx4v.jpg"
  }
  ]);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await axios.get('http://localhost:3000/get_posts');
        setPosts(response.data.posts);
      } catch (error) {
        console.error('Error fetching posts:', error);
      }
    };

    fetchPosts();
  }, []);




  return (
    <section className='feed-section'>
      {posts.length > 0 ? (
        posts.map((post) => (
          <div key={post._id} className='post-card'>
            <img src={post.image} alt={post.caption} />
            <p>{post.caption}</p>
          </div>
        ))
      ) : (
        <p>No posts available.</p>
      )}
    </section>
  )
}

export default Feed
