export function LoginScreen() {
    const handleLogin = () => {
        // Reindirizza l'utente alla rotta magica del Gateway che fa partire il flusso OAuth2
        window.location.href = '/oauth2/authorization/keycloak';
    };

    return (
        <div style={{ textAlign: 'center', marginTop: '50px', fontFamily: 'sans-serif' }}>
            <h2>Accesso Riservato</h2>
            <p style={{ color: '#666', marginBottom: '20px' }}>Devi autenticarti per vedere i messaggi.</p>
            <button
                onClick={handleLogin}
                style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer' }}
            >
                Fai Login con Keycloak
            </button>
        </div>
    );
}