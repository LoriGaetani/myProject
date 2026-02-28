package org.example.gateway

import org.springframework.security.core.annotation.AuthenticationPrincipal
import org.springframework.security.oauth2.core.oidc.user.OidcUser
import org.springframework.web.bind.annotation.GetMapping
import org.springframework.web.bind.annotation.RestController

@RestController
class UserController {

    @GetMapping("/me")
    fun getMe(@AuthenticationPrincipal user: OidcUser?): Map<String, Any> {
        // Se l'utente non c'è (niente sessione valida), ritorniamo false
        if (user == null) {
            return mapOf("authenticated" to false)
        }

        // Se c'è, restituiamo i suoi dati sicuri (NO TOKEN, solo anagrafica)
        return mapOf(
            "authenticated" to true,
            "name" to user.fullName,
            "email" to user.email
        )
    }
}