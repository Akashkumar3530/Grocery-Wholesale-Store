
package com.Maheshwari.config;

import java.util.List;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.provisioning.InMemoryUserDetailsManager;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.HttpStatusEntryPoint;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

@Configuration
public class SecurityConfig {

    @Value("${admin.username:admin}")
    private String adminUsername;

    @Value("${admin.password:}")
    private String adminPassword;

    // Password encryption
    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    // Admin account
    @Bean
    public InMemoryUserDetailsManager userDetailsService(
            PasswordEncoder passwordEncoder) {

        return new InMemoryUserDetailsManager(
            User.withUsername(adminUsername)
                .password(passwordEncoder.encode(adminPassword))
                .roles("ADMIN")
                .build()
        );
    }

    // CORS configuration
    @Bean
    public CorsConfigurationSource corsConfigurationSource() {

        CorsConfiguration configuration = new CorsConfiguration();

        configuration.setAllowedOrigins(
            List.of("http://localhost:5173"));

        configuration.setAllowedMethods(
            List.of("GET", "POST", "PUT", "DELETE", "OPTIONS"));

        configuration.setAllowedHeaders(
            List.of("*"));

        configuration.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source =
            new UrlBasedCorsConfigurationSource();

        source.registerCorsConfiguration("/**", configuration);

        return source;
    }

    // Spring Security configuration
    @Bean
    public SecurityFilterChain securityFilterChain(
            HttpSecurity http) throws Exception {

        http
            .cors(cors ->
                cors.configurationSource(corsConfigurationSource()))

            .csrf(csrf ->
                csrf.disable())

            .authorizeHttpRequests(auth -> auth

                // Customer order verification - PUBLIC
                .requestMatchers(HttpMethod.POST, "/orders/verify")
                .permitAll()

                // Customer order placement - PUBLIC
                .requestMatchers(HttpMethod.POST, "/orders")
                .permitAll()

                // Product viewing - PUBLIC
                .requestMatchers(HttpMethod.GET, "/products/**")
                .permitAll()

                // Product management - ADMIN ONLY
                .requestMatchers(HttpMethod.POST, "/products/**")
                .hasRole("ADMIN")

                .requestMatchers(HttpMethod.PUT, "/products/**")
                .hasRole("ADMIN")

                .requestMatchers(HttpMethod.DELETE, "/products/**")
                .hasRole("ADMIN")

                // Order viewing - ADMIN ONLY
                .requestMatchers(HttpMethod.GET, "/orders/**")
                .hasRole("ADMIN")

                // Customer credit management - ADMIN ONLY
                .requestMatchers("/admin/credit/**")
                .hasRole("ADMIN")

                // Admin login and logout
                .requestMatchers("/admin/login", "/admin/logout")
                .permitAll()

                // Other requests require authentication
                .anyRequest()
                .authenticated()
            )

            // Admin login
            .formLogin(form -> form

                .loginProcessingUrl("/admin/login")

                .usernameParameter("username")
                .passwordParameter("password")

                .successHandler((request, response, authentication) -> {
                    response.setStatus(HttpStatus.OK.value());
                    response.setContentType("application/json");
                    response.getWriter().write(
                        "{\"message\":\"Admin login successful\"}");
                })

                .failureHandler((request, response, exception) -> {
                    response.setStatus(HttpStatus.UNAUTHORIZED.value());
                    response.setContentType("application/json");
                    response.getWriter().write(
                        "{\"message\":\"Invalid username or password\"}");
                })
            )

            // Admin logout
            .logout(logout -> logout

                .logoutUrl("/admin/logout")

                .invalidateHttpSession(true)

                .deleteCookies("JSESSIONID")

                .logoutSuccessHandler((request, response, authentication) -> {
                    response.setStatus(HttpStatus.OK.value());
                    response.setContentType("application/json");
                    response.getWriter().write(
                        "{\"message\":\"Logged out successfully\"}");
                })
            )

            // Unauthorized response
            .exceptionHandling(exception -> exception

                .authenticationEntryPoint(
                    new HttpStatusEntryPoint(HttpStatus.UNAUTHORIZED))
            );

        return http.build();
    }
}
