import React, { useState } from 'react';
import { User, KeyRound, ArrowRight, Mail } from 'lucide-react';
import { RegisterFormProps, RegistrationData } from '@/types/auth.types';

export const RegisterForm: React.FC<RegisterFormProps> = ({ onSubmit, isLoading, onSwitchToLogin }) => {
    const [usernameOrEmail, setUsernameOrEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (!usernameOrEmail || !password || !confirmPassword) {
            setError('Vui lòng điền đầy đủ tất cả các trường.');
            return;
        }

        if (password.length < 6) {
            setError('Mật khẩu phải có ít nhất 6 ký tự.');
            return;
        }

        if (password !== confirmPassword) {
            setError('Mật khẩu xác nhận không khớp.');
            return;
        }

        if (!isLoading) {
            onSubmit({ usernameOrEmail, password, confirmPassword });
        }
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-100 p-4 font-sans">
            <div className="bg-white p-8 md:p-10 rounded-xl shadow-lg w-full max-w-md">

                <div className="flex items-start mb-6">
                    <div className="p-3 bg-white rounded-lg shadow-sm border border-gray-100 mr-4 flex-shrink-0">
                        <User className="w-6 h-6 text-red-500" />
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">Đăng Ký</h2>
                        <p className="text-sm text-gray-500 mt-2 leading-relaxed">
                            Tạo tài khoản mới để trải nghiệm đầy đủ các tính năng của dịch vụ.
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
                            <Mail className="h-5 w-5 text-gray-400 group-focus-within:text-gray-600" />
                        </div>
                        <input
                            type="email"
                            placeholder="Địa chỉ Email"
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
                            placeholder="Mật khẩu (tối thiểu 6 ký tự)"
                            value={password}
                            onChange={(e) => { setPassword(e.target.value); setError(''); }}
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
                            placeholder="Xác nhận Mật khẩu"
                            value={confirmPassword}
                            onChange={(e) => { setConfirmPassword(e.target.value); setError(''); }}
                            className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-gray-400 focus:ring-0 transition-colors text-gray-700 placeholder-gray-400"
                            required
                            disabled={isLoading}
                        />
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
                                Đăng Ký Ngay
                                <ArrowRight className="w-5 h-5 ml-2" strokeWidth={2.5} />
                            </span>
                        )}
                    </button>
                </form>

                <div className="mt-8 text-center text-sm text-gray-400">
                    Đã có tài khoản?{' '}
                    <button
                        type="button"
                        onClick={onSwitchToLogin}
                        className="text-gray-600 hover:text-red-600 font-semibold focus:outline-none transition-colors"
                    >
                        Đăng Nhập
                    </button>
                </div>
            </div>
        </div>
    );
};
