import type { IPost } from '@/interfaces';
import styles from '@components/Post/style.module.css';

interface IProps {
  data: IPost;
}

const Post = ({ data }: IProps) => {
  return (
    <article className={styles.post}>
      <header>
        <h3 className={styles.post__title}>{data.title}</h3>
      </header>
      <section className={styles.post__info}>
        <p>{data.body}</p>
      </section>
    </article>
  );
};

export default Post;
