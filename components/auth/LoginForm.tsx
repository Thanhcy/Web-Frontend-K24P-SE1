import React, { useState } from 'react';
import { Lock, User, KeyRound, ArrowRight } from 'lucide-react';
import { LoginFormProps, LoginData } from '@/types/auth.types';

export const LoginForm: React.FC<LoginFormProps> = ({ onSubmit, isLoading, onSwitchToRegister }) => {
    const [usernameOrEmail, setUsernameOrEmail] = useState('');
    const [password, setPassword] = useState('');
    const [rememberMe, setRememberMe] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (!usernameOrEmail || !password) {
            setError('Vui lòng điền tên đăng nhập và mật khẩu.');
            return;
        }

        if (!isLoading) {
            onSubmit({ usernameOrEmail, password, rememberMe });
        }
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-100 p-4 font-sans">
            <div className="bg-white p-8 md:p-10 rounded-xl shadow-lg w-full max-w-md">

                <div className="flex items-start mb-6">
                    <div className="p-3 bg-white rounded-lg shadow-sm border border-gray-100 mr-4 flex-shrink-0">
                        <Lock className="w-6 h-6 text-red-500" />
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">Đăng Nhập</h2>
                        <p className="text-sm text-gray-500 mt-2 leading-relaxed">
                            Dữ liệu cá nhân sẽ được dùng để hỗ trợ trải nghiệm của bạn trên trang web và quản lý quyền truy cập tài khoản.
                        </p>
                    </div>
                </div>

                {error && (
                    <div className="p-3 mb-4 bg-red-50 text-red-600 rounded-lg text-sm font-medium border border-red-100">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <User className="h-5 w-5 text-gray-400 group-focus-within:text-gray-600" />
                        </div>
                        <input
                            type="text"
                            placeholder="Tên đăng nhập / Email"
                            value={usernameOrEmail}
                            onChange={(e) => { setUsernameOrEmail(e.target.value); setError(''); }}
                            className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-gray-400 focus:ring-0 transition-colors text-gray-700 placeholder-gray-400"
                            required
                            disabled={isLoading}
                        />
                    </div>

                    <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <KeyRound className="h-5 w-5 text-gray-400 group-focus-within:text-gray-600" />
                        </div>
                        <input
                            type="password"
                            placeholder="Mật khẩu"
                            value={password}
                            onChange={(e) => { setPassword(e.target.value); setError(''); }}
                            className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-gray-400 focus:ring-0 transition-colors text-gray-700 placeholder-gray-400"
                            required
                            disabled={isLoading}
                        />
                    </div>

                    <div className="flex justify-between items-center pt-1">
                        <label className="flex items-center cursor-pointer select-none">
                            <input
                                type="checkbox"
                                checked={rememberMe}
                                onChange={(e) => setRememberMe(e.target.checked)}
                                className="w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
                                disabled={isLoading}
                            />
                            <span className="ml-2 text-sm text-gray-500 font-medium">Ghi nhớ tôi</span>
                        </label>
                        <a href="#" className="text-sm text-gray-800 hover:text-red-600 font-bold underline decoration-gray-400 hover:decoration-red-600 underline-offset-2 transition-all">
                            Quên mật khẩu?
                        </a>
                    </div>

                    <button
                        type="submit"
                        className={`w-full flex justify-center items-center font-bold py-3.5 px-4 rounded-lg transition-all duration-200 ${isLoading
                            ? 'bg-red-400 cursor-not-allowed'
                            : 'bg-[#D32F2F] hover:bg-red-700 text-white shadow-md hover:shadow-lg'
                            }`}
                        disabled={isLoading}
                    >
                        {isLoading ? (
                            <span className="flex items-center">
                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Đang xử lý...
                            </span>
                        ) : (
                            <span className="flex items-center text-lg">
                                Đăng Nhập Ngay
                                <ArrowRight className="w-5 h-5 ml-2" strokeWidth={2.5} />
                            </span>
                        )}
                    </button>
                </form>

                <div className="mt-8 text-center text-sm text-gray-400">
                    Chưa có tài khoản?{' '}
                    <button
                        type="button"
                        onClick={onSwitchToRegister}
                        className="text-gray-600 hover:text-red-600 font-semibold focus:outline-none transition-colors"
                    >
                        Đăng Ký ngay
                    </button>
                </div>
            </div>
        </div>
    );
};
