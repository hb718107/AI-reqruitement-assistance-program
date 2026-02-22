// Simulated Database (Table 2 - Job Postings)
let jobs = [
    {
      id: 1,
      title: "Frontend Developer",
      description: "Develop responsive web pages and integrate with AI backend models. You will be responsible for creating the Nexus AI dashboard.",
      required_skills: ["HTML", "CSS", "JavaScript", "React"],
      min_experience: "2-3 Years",
      education_level: "Bachelor's Degree",
      job_link_token: "nx-req-001",
      created_by: 1,
      status: "OPEN",
      created_at: "2026-01-21T00:00:00.000Z",
      deadline: "2026-02-28T00:00:00.000Z"
    },
    {
      id: 2,
      title: "Machine Learning Engineer",
      description: "Build ResNet and NLP models for CV screening and emotion tracking during automated interviews.",
      required_skills: ["Python", "TensorFlow", "PyTorch"],
      min_experience: "5+ Years",
      education_level: "Master's or PhD",
      job_link_token: "nx-req-002",
      created_by: 1,
      status: "OPEN",
      created_at: "2026-02-10T00:00:00.000Z",
      deadline: "2026-03-15T00:00:00.000Z"
    }
  ];
  
  // Get all jobs
  export const getJobs = (req, res) => {
    res.json(jobs);
  };
  
  // Get single job
  export const getJobById = (req, res) => {
    const job = jobs.find(j => j.id === parseInt(req.params.id));
    if (job) res.json(job);
    else res.status(404).json({ message: "Job not found" });
  };
  
  // Create job
  export const createJob = (req, res) => {
    const newJob = {
      id: jobs.length + 1,
      ...req.body,
      status: "OPEN",
      created_at: new Date().toISOString()
    };
    jobs.push(newJob);
    res.status(201).json(newJob);
  };
  
  // Delete job
  export const deleteJob = (req, res) => {
    jobs = jobs.filter(j => j.id !== parseInt(req.params.id));
    res.json({ message: "Job removed from pipeline" });
  };
