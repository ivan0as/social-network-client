import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { UserContext } from '../../context';
import { request } from '../../requests';
import { URL_IMG } from '../../config';
import { useTranslation } from 'react-i18next';
import css from './posts.module.css';

function Posts(props) {

    const { t } = useTranslation();

    const { posts, setPosts } = props

    const {
        user,
        token,
    } = useContext(UserContext)

    const likePost = (post) => {
        if (post.likes.find(item => item.userId === user.id)) {
            const method = 'delete'

            const url = `likes/${post.id}`

            const headers = {
                'Authorization': `Bearer ${token}`,
            }
            
            const option = {
                method: method,
                url: url,
                headers: headers
            }

            request(option).then (response => {
                const addLike = response.data
                
                setPosts(
                    posts?.map((obj, i)=>{
                        if (post.id === obj.id) {
                            obj!.likes!.map((objLike, j) => {
                                if (objLike.userId === user.id) {
                                    if (Array.isArray(obj!.likes)) {
                                        obj!.likes?.splice(j, 1)
                                    }
                                }
                            })
                        }

                        return obj
                    })
                )
            }).catch(error => {
                console.log(error.toJSON())
                alert(error.response.data.message)
            })
        } else {
            const method = 'post'

            const url = `likes/${post.id}`

            const headers = {
                'Authorization': `Bearer ${token}`,
            }
            
            const option = {
                method: method,
                url: url,
                headers: headers
            }

            request(option).then (response => {
                const addLike = response.data

                setPosts(
                    posts?.map((obj, i)=>{
                        if (post.id === obj.id) {
                            obj!.likes!.push(addLike)
                        }

                        return obj
                    })
                )
            }).catch(error => {
                console.log(error.toJSON())
                alert(error.response.data.message)
            })
        }
    }

    const likeRequest = (post) => {
        return(
            <button className={css.btn_like} onClick={()=> likePost(post)}>
                <div className={`
                ${css.like_img} 
                ${post.likes.find(item => item.userId === user.id) &&(
                    css.pressed_like
                )}`
            }></div>
                <span className={css.number_like}>{post.likes.length}</span>
            </button>
        )
    }

    return (
        <div className={css.posts}>
            {posts && (
                <>
                    {posts.map(post =>{
                        return (
                            <div className={css.post} key={post.id}>
                                {post.user &&(
                                    <Link to={`/user/${post.user.id}`} className={css.link}>
                                        <div className={css.user_info}>
                                                <img src={URL_IMG + post.user.img} alt={t('profile.picture')} className={css.img_ava}/>
                                                <p>{post.user.name}</p>
                                        </div>
                                    </Link>
                                )}
                                {post.img && (
                                    <img src={URL_IMG + post.img} alt={t('posts.picture')} className={css.img}/>
                                )}
                                <p>{post.text}</p>
                                {post && (
                                    <p className={css.like}>{likeRequest(post)}</p>
                                )}
                            </div>
                        )
                    })}
                </>
            )}
        </div>
    );
}

export default Posts;
