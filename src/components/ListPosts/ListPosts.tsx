import type { TListPosts } from '@/interfaces';
import styles from '@components/ListPosts/style.module.css';
import { useEffect, useState } from 'react';
import Post from '../Post/Post';

const ListPosts = () => {
  const [posts, setPosts] = useState<[] | TListPosts>([]);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(response => response.json())
      .then(json => setPosts(json));
  }, []);

  return (
    <div className={styles.list}>{posts?.length > 0 && posts.map(post => <Post key={post.id} data={post} />)}</div>
  );
};

export default ListPosts;
