import { useState, useEffect, useContext, useRef } from 'react';
import { UserContext } from '../../context';
import { IMessages, IUser } from '../../types/types';
import { request } from '../../requests';
import { useParams, Link } from 'react-router-dom';
import { URL_IMG } from '../../config';
import { useTranslation } from 'react-i18next';
import css from './messages.module.css';

function Messages(props) {

    const { t } = useTranslation();

    const { 
        // eventListenerScroll, 
        // increasingPostLimits,
        // setFetching,
        // setMaxLimit,
        // limit,
        // fetching
    } = props

    const {
        user,
        token,
    } = useContext(UserContext)

    const [messages, setMessages] = useState<IMessages[]>()

    const [sendingMessage, setSendingMessage] = useState<IMessages>({
        text: '',
    })

    const [companion, setCompanion] = useState<IUser>()

    const {id} = useParams()

    const textareaRef = useRef<HTMLTextAreaElement>(null)

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const textarea = e.target

        textarea.style.height = '30px'

        if (textarea.scrollHeight > 30) {
            textarea.style.height = `${textarea.scrollHeight}px`
        }

        const fieldName = e.target.name
        setSendingMessage({...sendingMessage, [fieldName]: e.target.value})
        
    }

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            messageSubmit(e)
        }
    }

    const getMessages = () => {

            const method = 'get'

            const url = `messages/${id}`

            const headers = {
            'Authorization': `Bearer ${token}`,
            }

            const option = {
                method: method,
                url: url,
                headers: headers,
            }

            request(option).then(response => {
                setMessages(response.data)
            }).catch(error => {
                alert(error.response.data.message)
            })
        }

    useEffect(() => {

        getMessages()

        const interval = setInterval(() => {
            getMessages();
        }, 3000)

        const method = 'get'

        const url = `user/${id}`

        const headers = {
            'Authorization': `Bearer ${token}`,
        }

        const option = {
            method: method,
            url: url,
            headers: headers,
        }

        request(option).then(response => {
            setCompanion(response.data)
        }).catch(error => {
            alert(error.response.data.message)
        })

        return () => clearInterval(interval);
    }, [])

    const messageSubmit = (event) => {
        event.preventDefault()

        const method = 'post'
        
        const url = `messages/${id}`

        const headers = {
            'Authorization': `Bearer ${token}`,
        }

        const data = sendingMessage
        
        const option = {
            method: method,
            url: url,
            headers: headers,
            data: data
        }

        request(option).then (responseData => {
            setSendingMessage({text: ''})

            if (textareaRef.current) {
                textareaRef.current.style.height = '30px';
            }

            getMessages()
        }).catch(error => {
            alert(error.response.data.message)
        })
    }


    return (
        <div className={css.dialog}>
            <div className={css.dialog_header}>
                <Link to={'/dialogs'} className={`${css.link} ${css.back_button}`}>
                    <button>{t('messages.back')}</button>
                </Link>
                <Link to={`/user/${id}`} className={css.link}>
                    <div className={css.dialog_header_info}>
                        <p>{companion?.name}</p>
                        <img src={URL_IMG + companion?.img} alt={t('profile.picture')} className={css.avatar_img} />
                    </div>
                </Link>
            </div>
            <div className={css.dialog_messages}>
                {messages?.map((message) => {
                    return (
                        <div key={message.id} className={
                            message.userId === user.id
                            ?   css.main_user
                            :   css.companion
                        }>
                            <p>{message.text}</p>
                        </div>
                    )
                })}
            </div>
            <form className={css.sending_message} onSubmit={messageSubmit}>
                <textarea 
                    name="text" 
                    value={sendingMessage?.text} 
                    ref={textareaRef} 
                    onChange={handleChange} 
                    placeholder={t('messages.write_message')}
                    onKeyDown={handleKeyDown}
                    ></textarea>
                <button type='submit'>{t('messages.send')}</button>
            </form>
        </div>
    )
}

export default Messages