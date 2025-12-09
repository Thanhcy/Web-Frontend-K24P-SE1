import React, { useState } from 'react';
import { LoginForm } from './LoginForm';
import { RegisterForm } from './RegisterForm';
import { NotificationMessage } from './NotificationMessage';
import ProductListing from '@/app/ProductListing';
import { Account, LoginData, RegistrationData, LoginStatus } from '@/types/auth.types';

export default function AuthPage() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [isLoginView, setIsLoginView] = useState(true);
    const [loginStatus, setLoginStatus] = useState<LoginStatus>('idle');
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const [accounts, setAccounts] = useState<Account[]>([
        { usernameOrEmail: 'test@example.com', password: '123456' },
    ]);

    const handleLogin = async (data: LoginData) => {
        setLoginStatus('loading');
        setErrorMessage(null);

        console.log("Dữ liệu đăng nhập:", data);

        await new Promise(resolve => setTimeout(resolve, 1500));

        const foundAccount = accounts.find(
            acc => acc.usernameOrEmail === data.usernameOrEmail && acc.password === data.password
        );

        if (foundAccount) {
            setIsLoggedIn(true);
            setLoginStatus('success');
        } else {
            setErrorMessage('Sai tên đăng nhập/email hoặc mật khẩu. Vui lòng thử lại.');
            setLoginStatus('error');
        }
    };

    const handleRegister = async (data: RegistrationData) => {
        setLoginStatus('loading');
        setErrorMessage(null);

        console.log("Dữ liệu đăng ký:", data);

        await new Promise(resolve => setTimeout(resolve, 1500));

        const isExisting = accounts.some(acc => acc.usernameOrEmail === data.usernameOrEmail);

        if (isExisting) {
            setErrorMessage('Email này đã được đăng ký. Vui lòng đăng nhập hoặc dùng email khác.');
            setLoginStatus('error');
        } else {
            const newAccount: Account = { usernameOrEmail: data.usernameOrEmail, password: data.password };
            setAccounts(prev => [...prev, newAccount]);

            setErrorMessage('Đăng ký thành công! Vui lòng đăng nhập.');
            setLoginStatus('success');
            setIsLoginView(true);
        }
    };


    if (isLoggedIn) {
        return <ProductListing />;
    }

    return (
        <div className="relative">
            <NotificationMessage
                status={loginStatus}
                message={errorMessage}
                onClose={() => setErrorMessage(null)}
            />

            {isLoginView ? (
                <LoginForm
                    onSubmit={handleLogin}
                    isLoading={loginStatus === 'loading'}
                    onSwitchToRegister={() => {
                        setIsLoginView(false);
                        setErrorMessage(null);
                        setLoginStatus('idle');
                    }}
                />
            ) : (
                <RegisterForm
                    onSubmit={handleRegister}
                    isLoading={loginStatus === 'loading'}
                    onSwitchToLogin={() => {
                        setIsLoginView(true);
                        setErrorMessage(null);
                        setLoginStatus('idle');
                    }}
                />
            )}
        </div>
    );
}
