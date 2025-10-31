FROM maven:3.9-eclipse-temurin-17

WORKDIR /app

COPY pom.xml .
COPY src src

RUN mvn clean package -DskipTests -B

RUN ls -la target/
RUN find target/ -name "*.jar" -type f

EXPOSE 8080
# 使用通配符启动
CMD ["sh", "-c", "java -jar target/*.jar"]