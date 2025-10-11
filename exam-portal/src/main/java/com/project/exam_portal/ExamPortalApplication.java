package com.project.exam_portal;

import com.project.exam_portal.common.auth.models.AppRole;
import com.project.exam_portal.common.auth.models.Users;
import com.project.exam_portal.common.auth.repositories.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.client.RestTemplate;

@SpringBootApplication
public class ExamPortalApplication {

	public static void main(String[] args) {
		SpringApplication.run(ExamPortalApplication.class, args);
	}

	@Bean
	CommandLineRunner initDefaultAdmin(UserRepository userRepository, PasswordEncoder passwordEncoder) {
		return args -> {
			if (!userRepository.existsByRole(AppRole.ROLE_ADMIN)) {
				Users admin = Users.builder()
						.username("default_admin")
						.email("admin@example.com")
						.password(passwordEncoder.encode("admin123"))
						.role(AppRole.ROLE_ADMIN)
						.build();

				userRepository.save(admin);
				System.out.println("✅ Default admin created: admin@example.com / admin123");
			}
		};
	}

	// ✅ RestTemplate bean for GenAI calls
	@Bean
	public RestTemplate restTemplate() {
		return new RestTemplate();
	}
}
