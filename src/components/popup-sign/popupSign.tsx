import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { IUser } from '../../types/types';
import { request } from '../../requests';
import { UserContext } from '../../context';
import css from './popupSign.module.css'

function PopupSign() {

  const {
    user,
    setUser,
    setToken,
    setAuthorization,
  } = useContext(UserContext)

  const navigate = useNavigate()

  const [registrationSwither, setRegistrationSwither] = useState(false)

  const [login, setLogin] = useState<IUser>({
    login: '',
    password: ''
  })

  const [registration, setRegistration] = useState<IUser>({
    login: '',
    password: '',
    name: '',
    age: undefined,
    city: '',
    university: '',
    img: ''
  })

  const buttonSwitch = () => {
    setRegistrationSwither(!registrationSwither)
  }

  const handleChangeLogin = (event) => {
    const fieldName = event.target.name
    setLogin({...login, [fieldName]: event.target.value})
  }

  const handleChangeRegistration = (event) => {
    const fieldName = event.target.name
    setRegistration({...registration, [fieldName]: event.target.value})
  }

  const selectFile = e => {
    const fieldName = e.target.name
    const file = e.target.files[0]
		setRegistration({...registration, [fieldName]: file})
  }

  const loginSubmit = (event) => {
    event.preventDefault()

    const method = 'post'
    
    const url = 'user/login'

    const data = login
    
    const option = {
        method: method,
        url: url,
        data: data
    }

    request(option).then (responseData => {
      setToken(responseData.data.token)
      setUser(responseData.data.user)
      navigate('/feed')
    }).catch(error => {
      alert(error.response.data.message)
    })
  }

  const registrationSubmit = (event) => {
    event.preventDefault()

    const method = 'post'
    
    const url = 'user/registration'

    const formData = new FormData()

    for (let key in registration) {
      formData.append(key, registration[key])
    }

    const data = formData
    
    const option = {
        method: method,
        url: url,
        data: data
    }

    request(option).then (responseData => {
      setToken(responseData.data.token)
      setUser(responseData.data.user)
      navigate('/feed')
    }).catch(error => {
      alert(error.response.data.message)
    })
  }

  useEffect(() => {
    if (user) {
        setAuthorization(true)
    } else {
        setAuthorization(false)
    }
  }, [user, setAuthorization])

  return (
    <div className={css.main}>
     <div className={css.main_content}>
      {!registrationSwither
        ? <form className={css.form} onSubmit={loginSubmit}>
            <label>Логин<input name="login" value={login?.login} onChange={handleChangeLogin}/></label>
            <label>Пароль<input type="password" name="password" value={login?.password} onChange={handleChangeLogin}/></label>
            <button type='submit' className={`${css.btn} ${css.btn_type}`}>Войти</button>
            <button className={css.btn} onClick={buttonSwitch}>Регистрация</button>
          </form>
        : <form className={css.form} onSubmit={registrationSubmit}>
            <label>Логин<input name='login' value={registration.login} onChange={handleChangeRegistration}/></label>
            <label>Пароль<input type="password" name='password' value={registration.password} onChange={handleChangeRegistration}/></label>
            <label>Имя<input  name='name' value={registration.name} onChange={handleChangeRegistration}/></label>
            <label>Возраст<input  name='age' value={registration.age} onChange={handleChangeRegistration}/></label>
            <label>Город<input  name='city' value={registration.city} onChange={handleChangeRegistration}/></label>
            <label>Университет<input  name='university' value={registration.university} onChange={handleChangeRegistration}/></label>
            <label className={css.input_file}>Фото пользователя<input type="file" accept="image/*" name={'img'} onChange={selectFile}/><span>Выберите файл</span></label>
            <button type='submit' className={`${css.btn} ${css.btn_type}`}>Зарегистрироваться</button>
            <button className={css.btn} onClick={buttonSwitch}>Авторизация</button>
          </form>
        }
      
     </div>
    </div>
  );
}
  
export default PopupSign;
  