package org.example.gateway

import org.springframework.context.annotation.Bean
import org.springframework.context.annotation.Configuration
import org.springframework.security.config.Customizer
import org.springframework.security.config.annotation.web.reactive.EnableWebFluxSecurity
import org.springframework.security.config.web.server.ServerHttpSecurity
import org.springframework.security.oauth2.client.oidc.web.server.logout.OidcClientInitiatedServerLogoutSuccessHandler
import org.springframework.security.oauth2.client.registration.ReactiveClientRegistrationRepository
import org.springframework.security.web.server.SecurityWebFilterChain
import org.springframework.security.web.server.authentication.RedirectServerAuthenticationSuccessHandler

@Configuration
@EnableWebFluxSecurity
class SecurityConfig(private val clientRegistrationRepository: ReactiveClientRegistrationRepository) {

    @Bean
    fun loginSuccessHandler(): RedirectServerAuthenticationSuccessHandler {
        return RedirectServerAuthenticationSuccessHandler("http://localhost:5173/")
    }

    @Bean
    fun oidcLogoutSuccessHandler(): OidcClientInitiatedServerLogoutSuccessHandler {
        val handler = OidcClientInitiatedServerLogoutSuccessHandler(clientRegistrationRepository)
        handler.setPostLogoutRedirectUri("http://localhost:5173/")
        return handler
    }

    @Bean
    fun springSecurityFilterChain(http: ServerHttpSecurity): SecurityWebFilterChain {
        http
            .authorizeExchange { exchanges ->
                exchanges.pathMatchers("/me").permitAll()
                exchanges.anyExchange().authenticated()
            }
            .oauth2Login { oauth2 ->
                oauth2.authenticationSuccessHandler(loginSuccessHandler())
            }
            .logout { logout ->
                logout.logoutSuccessHandler(oidcLogoutSuccessHandler())
            }

        return http.build()
    }
}