export interface Account {
    usernameOrEmail: string;
    password: string;
}

export interface LoginData extends Account {
    rememberMe: boolean;
}

export interface RegistrationData extends Account {
    confirmPassword: string;
}

export interface LoginFormProps {
    onSubmit: (data: LoginData) => void;
    onSwitchToRegister: () => void;
    isLoading: boolean;
}

export interface RegisterFormProps {
    onSubmit: (data: RegistrationData) => void;
    onSwitchToLogin: () => void;
    isLoading: boolean;
}

export type LoginStatus = 'idle' | 'loading' | 'error' | 'success';
