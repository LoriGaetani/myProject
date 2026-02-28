import type {User} from '../types';

interface HeaderProps {
    user: User;
}

export function Header({ user }: HeaderProps) {
    return (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
    <h1>I Miei Messaggi</h1>
    <div>
    <span style={{ marginRight: '15px' }}>Ciao, <b>{user.name}</b>!</span>
    {/* Questo chiama la rotta di logout nativa di Spring Security sul Gateway */}
    <button onClick={() => window.location.href = '/logout'} style={{ height: '30px' }}>
    Logout
    </button>
    </div>
    </div>
);
}