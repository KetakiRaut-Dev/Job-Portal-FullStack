package jobportal.controller;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jobportal.entity.Job;
import jobportal.repository.JobRepository;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/jobs")
public class JobController {

    @Autowired
    private JobRepository jobRepository;

    // ➕ ADD JOB
    @PostMapping
    public ResponseEntity<Job> addJob(@RequestBody Job job) {
        return ResponseEntity.ok(jobRepository.save(job));
    }

    // 📄 GET ALL JOBS
    @GetMapping
    public ResponseEntity<List<Job>> getAllJobs() {
        return ResponseEntity.ok(jobRepository.findAll());
    }

    // 🔍 GET BY ID
    @GetMapping("/{id}")
    public ResponseEntity<?> getJobById(@PathVariable Long id) {

        Optional<Job> job = jobRepository.findById(id);

        if (job.isPresent()) {
            return ResponseEntity.ok(job.get());
        }

        return ResponseEntity.badRequest().body("Job Not Found");
    }

    // ✏️ UPDATE JOB
    @PutMapping("/{id}")
    public ResponseEntity<?> updateJob(@PathVariable Long id, @RequestBody Job job) {

        Optional<Job> existingJob = jobRepository.findById(id);

        if (existingJob.isPresent()) {

            Job j = existingJob.get();
            j.setTitle(job.getTitle());
            j.setCompany(job.getCompany());
            j.setLocation(job.getLocation());
            j.setSalary(job.getSalary());
            j.setDescription(job.getDescription());

            return ResponseEntity.ok(jobRepository.save(j));
        }

        return ResponseEntity.badRequest().body("Job Not Found");
    }

    // ❌ DELETE JOB
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteJob(@PathVariable Long id) {

        if (jobRepository.existsById(id)) {
            jobRepository.deleteById(id);
            return ResponseEntity.ok("Job Deleted Successfully");
        }

        return ResponseEntity.badRequest().body("Job Not Found");
    }

    // 🚀 APPLY JOB (IMPROVED)
    @PostMapping("/apply/{id}")
    public ResponseEntity<?> applyJob(@PathVariable Long id) {

        Optional<Job> job = jobRepository.findById(id);

        if (job.isPresent()) {
            return ResponseEntity.ok(
                "Applied Successfully for Job ID: " + id
            );
        }

        return ResponseEntity.badRequest().body("Job Not Found");
    }
}