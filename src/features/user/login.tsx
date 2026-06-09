import { useState } from 'react'
import { useForm } from 'react-hook-form';
import { Input } from '../../components/input';
import { Button, Link } from '@nextui-org/react';
import { useLazyCurrentQuery, useLoginMutation } from '../../app/services/userApi';
import { useNavigate } from 'react-router-dom';
import { ErrorMessage } from '../../components/error-message';
import { hasErrorField } from '../../utils/has-error-field';

type Login = {
    email:string;
    password: string;
}

type Props = {
    setSelected: (value: string) => void;
}

export const Login: React.FC<Props> = ({setSelected}) => {
    const {
        handleSubmit, // функция для обработки отправки формы
        control, // объект для управления полями (передается в Input)
        formState: {errors} // объект с ошибками валидации
    } = useForm<Login>({
        mode:"onChange", // валидация при каждом изменении поля
        reValidateMode:"onBlur", // повторная валидация при потере фокуса
        defaultValues:{
            email:"",
            password:""
        }
    });

    const [login, {isLoading}] = useLoginMutation()
    const navigate = useNavigate();
    const [error, setError] = useState('');
    const [triggerCurrentQuery] = useLazyCurrentQuery()

    const onSubmit = async(data:Login) => {
        try {
            await login(data).unwrap()//unwrap для try/catch
            await triggerCurrentQuery().unwrap()
            navigate('/')
        } catch (error) {
            if(hasErrorField(error)){
                setError(error.data.error)
            }
        }
    }
  return (
    <form className='flex flex-col gap-4' onSubmit={handleSubmit(onSubmit)}>
        <Input
            control={control}
            name='email'
            label='Email'
            type='email'
            required='Обязательное поле'
        />
        <Input
            control={control}
            name='password'
            label='Пароль'
            type='password'
            required='Обязательное поле'
        />

        <ErrorMessage error={error}/>

        <p className="text-center text-small">
            Нет аккаунта?{" "}
            <Link
                size='sm'
                className='cursor-pointer'
                onPress={()=> setSelected("sign-up")}
            >
                Зарегистрируйтесь
            </Link>
        </p>
        <div className="flex gap-2 justify-end">
            <Button fullWidth color='primary' type='submit' isLoading={isLoading}>
                Войти
            </Button>
        </div>
    </form>
  )
}
