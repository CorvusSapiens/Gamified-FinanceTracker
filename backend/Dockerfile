FROM maven:3.9-eclipse-temurin-17

WORKDIR /app

# Install curl for healthcheck
RUN apt-get update && apt-get install -y curl && rm -rf /var/lib/apt/lists/*

COPY pom.xml .
COPY src src

RUN mvn clean package -DskipTests -B

RUN ls -la target/
RUN find target/ -name "*.jar" -type f

EXPOSE 8080
CMD ["sh", "-c", "java -jar target/*.jar"]