package jobportal.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import jobportal.entity.Job;

@Repository
public interface JobRepository extends JpaRepository<Job, Long> {

}