FROM maven:3.9.6-eclipse-temurin-17 AS build

WORKDIR /app
COPY pom.xml .
COPY src ./src
RUN mvn -e -DskipTests package

FROM eclipse-temurin:17-jre
WORKDIR /app
COPY --from=build /app/target/quiz-app-*.jar app.jar

VOLUME /uploads
EXPOSE 8080
ENTRYPOINT ["sh", "-c", "echo '=== ENVIRONMENT ===' && env | grep SPRING && echo '=== STARTING APP ===' && java -jar app.jar"]

