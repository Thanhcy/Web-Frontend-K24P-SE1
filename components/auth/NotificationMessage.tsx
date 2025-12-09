import React from 'react';
import { CheckCircle, XCircle } from 'lucide-react';
import { LoginStatus } from '@/types/auth.types';

interface NotificationMessageProps {
    status: LoginStatus;
    message: string | null;
    onClose: () => void;
}

export const NotificationMessage: React.FC<NotificationMessageProps> = ({ status, message, onClose }) => {
    if (!message || (status !== 'error' && status !== 'success')) {
        return null;
    }

    return (
        <div
            className={`absolute top-4 left-1/2 transform -translate-x-1/2 w-full max-w-md p-4 rounded-lg shadow-lg flex items-center z-50 animate-fadeIn ${status === 'error'
                    ? 'bg-red-100 border border-red-400 text-red-700'
                    : 'bg-green-100 border border-green-400 text-green-700'
                }`}
        >
            {status === 'error' ? (
                <XCircle className="w-5 h-5 mr-3 flex-shrink-0" />
            ) : (
                <CheckCircle className="w-5 h-5 mr-3 flex-shrink-0" />
            )}

            <p className="text-sm font-medium">{message}</p>
            <button onClick={onClose} className="ml-auto text-current opacity-70 hover:opacity-100">
                &times;
            </button>
        </div>
    );
};
