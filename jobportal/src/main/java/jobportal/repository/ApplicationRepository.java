package jobportal.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import jobportal.entity.Application;

@Repository
public interface ApplicationRepository extends JpaRepository<Application, Long> {

}