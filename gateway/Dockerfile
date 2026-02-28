# --- STAGE 1: Build (Compilazione) ---
FROM eclipse-temurin:21-jdk-alpine AS build
WORKDIR /app

# Copia i file di configurazione di Gradle
COPY gradlew .
COPY gradle gradle
COPY build.gradle.kts .
COPY settings.gradle.kts .

# Diamo i permessi di esecuzione al wrapper di Gradle (evita errori su Linux/Mac)
RUN chmod +x ./gradlew

# Scarica le dipendenze (questo step viene cachato da Docker per velocizzare le build successive)
RUN ./gradlew dependencies --no-daemon

# Copia il codice sorgente e compila l'applicazione
COPY src src
RUN ./gradlew bootJar --no-daemon

# --- STAGE 2: Run (Esecuzione) ---
FROM eclipse-temurin:21-jre-alpine
WORKDIR /app

# Best practice di sicurezza: creiamo un utente non-root
RUN addgroup -S spring && adduser -S spring -G spring
USER spring

# Copiamo SOLO il file .jar compilato dallo Stage 1
# Nota: Spring Boot genera il jar nella cartella build/libs/
COPY --from=build /app/build/libs/*.jar app.jar

# Esponiamo la porta 8000 (quella che abbiamo configurato nell'application.yml del Gateway)
EXPOSE 8000

# Comando di avvio
ENTRYPOINT ["java", "-jar", "app.jar"]