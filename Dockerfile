# --- STAGE 1: Build (Compilazione) ---
FROM eclipse-temurin:21-jdk-alpine AS build
WORKDIR /app

# Copia i file di configurazione di Gradle
COPY gradlew .
COPY gradle gradle
COPY build.gradle.kts .
COPY settings.gradle.kts .

# Scarica le dipendenze (sfrutta la cache di Docker per essere più veloce le volte successive)
RUN ./gradlew dependencies --no-daemon

# Copia il tuo codice sorgente e compila l'applicazione
COPY src src
RUN ./gradlew bootJar --no-daemon

# --- STAGE 2: Run (Esecuzione) ---
FROM eclipse-temurin:21-jre-alpine
WORKDIR /app

# Best practice di sicurezza: crea un utente non-root
RUN addgroup -S spring && adduser -S spring -G spring
USER spring

# Prendi SOLO il file .jar compilato dallo Stage 1 e scarta tutto il resto (Gradle, codice sorgente, ecc.)
COPY --from=build /app/build/libs/*.jar app.jar

# Esponi la porta (anche se NGINX ci parlerà internamente)
EXPOSE 8080

# Comando per avviare l'app
ENTRYPOINT ["java", "-jar", "app.jar"]