import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { IDialogs } from '../../types/types';
import { request } from '../../requests';
import { URL_IMG } from '../../config';
import { UserContext } from '../../context';
import { useTranslation } from 'react-i18next';
import css from './dialogs.module.css';

function Dialogs() {

    const { t } = useTranslation();

    const {
        user,
        token,
    } = useContext(UserContext)

    const [dialogs, setDialogs] = useState<IDialogs[]>()

    useEffect(() => {
        const method = 'get'

        const url = 'dialogs'

        const headers = {
            'Authorization': `Bearer ${token}`,
        }

        const option = {
            method: method,
            url: url,
            headers: headers,
        }

        request(option).then(response => {
            setDialogs(response.data)
        }).catch(error => {
            alert(error.response.data.message)
        })
    }, [token])

    return (
        <div className={css.dialogs_list}>
            {dialogs?.length !== 0
                ?
                <>
                    {dialogs?.map((dialogs) => {
                        return (
                            <div key={dialogs.id}>
                                {dialogs.user?.id === user.id
                                    ?
                                    <div className={css.dialog}>
                                        <Link to={`/dialogs/${dialogs.user2?.id}`} state={{ nameCompanion: dialogs.user2?.name, imgCompanion: dialogs.user2?.img }} className={css.link}>
                                            <div className={css.info_dialog}>
                                                <img src={URL_IMG + dialogs.user2?.img} alt={t('profile.picture')} className={css.avatar_img} />
                                                <div className={css.info_message_name}>
                                                    <p>{dialogs.user2?.name}</p>
                                                    <p className={css.info_message}>{dialogs.messages?.[0]?.text}</p>
                                                </div>
                                            </div>
                                        </Link>
                                    </div>
                                    :
                                    <div className={css.dialog}>
                                        <Link to={`/dialogs/${dialogs.user?.id}`} state={{ nameCompanion: dialogs.user?.name, imgCompanion: dialogs.user?.img }} className={css.link}>
                                            <div className={css.info_dialog}>
                                                <img src={URL_IMG + dialogs.user?.img} alt="Аватарка" className={css.avatar_img} />
                                                <div className={css.info_message_name}>
                                                    <p>{dialogs.user2?.name}</p>
                                                    <p className={css.info_message}>{dialogs.messages?.[0]?.text}</p>
                                                </div>
                                            </div>
                                        </Link>
                                    </div>
                                }
                            </div>
                        )
                    })}
                </>
                :
                <div className={css.not_dialog}>
                    <p>У вас нет диалогов</p>
                </div>
            }
        </div>
    )
}

export default Dialogs