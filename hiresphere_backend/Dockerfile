# Use a Maven image with Java 25 to build the Spring Boot app
FROM eclipse-temurin:25-jdk AS build

# Set the working directory
WORKDIR /app

# Copy Maven wrapper first
COPY mvnw .
COPY .mvn .mvn

# Copy the pom.xml and install the dependencies
COPY pom.xml ./
RUN ./mvnw dependency:go-offline

# Copy the source code then build the application
COPY src ./src
RUN ./mvnw clean package -DskipTests

# Use a Java 25 runtime image to run the application
FROM eclipse-temurin:25-jre

# Set the working directory
WORKDIR /app

# Copy the built JAR file from the build stage
COPY --from=build /app/target/*.jar app.jar

# Expose port 8080
EXPOSE 8080

# Specify the command to run the application
ENTRYPOINT ["java", "-jar", "/app/app.jar"]