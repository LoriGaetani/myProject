# --- STAGE 1: Build con l'immagine ufficiale di Gradle ---
FROM gradle:8.5-jdk21 AS build
WORKDIR /workspace

# Copiamo tutto il contenuto della cartella del Gateway dentro il container
COPY . /workspace

# Compiliamo saltando i test per fare più in fretta e forzando IPv4 per evitare blocchi di rete
RUN gradle build --no-daemon -x test -Djava.net.preferIPv4Stack=true

# --- STAGE 2: Run (Leggero per la produzione) ---
FROM eclipse-temurin:21-jre-alpine
WORKDIR /app

# Sicurezza: utente non-root
RUN addgroup -S spring && adduser -S spring -G spring
USER spring

# Copia SOLO il jar generato.
# Nota: Spring Boot 3 genera un file che finisce per "-SNAPSHOT.jar", usiamo l'asterisco per prenderlo sicuro.
COPY --from=build /workspace/build/libs/*.jar app.jar

# Esponiamo la porta del Gateway
EXPOSE 8000

# Avviamo l'applicazione (passiamo anche il parametro della porta per sicurezza assoluta)
ENTRYPOINT ["java", "-Dserver.port=8000", "-jar", "app.jar"]