export interface User {
    authenticated: boolean;
    name?: string;
    email?: string;
}

export interface Message {
    id: number;
    content: string;
    createdAt: string;
}