document.addEventListener('DOMContentLoaded', () => {
    // Navigation
    const navBtns = document.querySelectorAll('.nav-btn');
    const sections = document.querySelectorAll('.form-step');

    navBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all
            navBtns.forEach(b => b.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));

            // Add active class to clicked
            btn.classList.add('active');
            const stepId = btn.getAttribute('data-step');
            document.getElementById(`step-${stepId}`).classList.add('active');
        });
    });

    // Dynamic Fields
    window.addExperienceField = () => {
        const template = document.getElementById('experienceTemplate');
        const clone = template.content.cloneNode(true);
        document.getElementById('experienceContainer').appendChild(clone);
    };

    window.addProjectField = () => {
        // Reuse experience template for now or create a specific one if needed
        // For simplicity in this v1, we can use a similar structure or create a new template
        // Let's create a simple project card dynamically
        const container = document.getElementById('projectsContainer');
        const div = document.createElement('div');
        div.className = 'card-item project-item';
        div.innerHTML = `
            <div class="card-header">
                <h3>New Project</h3>
                <button class="delete-btn" onclick="this.closest('.project-item').remove()"><i class="fa-solid fa-trash"></i></button>
            </div>
            <div class="grid-2">
                <div class="input-group">
                    <label>Project Name</label>
                    <input type="text" class="proj-name" placeholder="HR Analytics Dashboard">
                </div>
                <div class="input-group">
                    <label>Role</label>
                    <input type="text" class="proj-role" placeholder="Lead Recruiter">
                </div>
                <div class="input-group full-width">
                    <label>Description</label>
                    <textarea class="proj-desc" rows="2" placeholder="Project details..."></textarea>
                </div>
                <div class="input-group full-width">
                    <label>Link</label>
                    <input type="url" class="proj-link" placeholder="https://...">
                </div>
            </div>
        `;
        container.appendChild(div);
    };

    window.addJobField = () => {
        const template = document.getElementById('jobTemplate');
        const clone = template.content.cloneNode(true);
        document.getElementById('jobsContainer').appendChild(clone);
    };

    // Generate Portfolio
    document.getElementById('generateBtn').addEventListener('click', generatePortfolio);

    // Generate Portfolio
    document.getElementById('generateBtn').addEventListener('click', generatePortfolio);

    // Mock LinkedIn Import Logic
    const populateMockData = () => {
        // Personal
        document.getElementById('fullName').value = "Alex Morgan";
        document.getElementById('jobTitle').value = "Senior Technical Recruiter";
        document.getElementById('aboutMe').value = "Passionate about connecting top talent with innovative companies. 7+ years of experience in full-cycle recruiting for tech startups and Fortune 500s.";
        document.getElementById('email').value = "alex.morgan@example.com";
        document.getElementById('phone').value = "+1 (555) 123-4567";
        document.getElementById('location').value = "San Francisco, CA";
        document.getElementById('profileImage').value = "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";

        // Social
        document.getElementById('linkedinUrl').value = "https://linkedin.com/in/alexmorgan";
        document.getElementById('githubUrl').value = "https://github.com/alexrecruits";
        document.getElementById('websiteUrl').value = "https://alexmorgan.io";

        // Skills
        document.getElementById('skillsList').value = "Technical Recruiting, Sourcing, Boolean Search, ATS Management, Employer Branding, Diversity & Inclusion, Salary Negotiation";

        // Add Mock Experience
        // Clear existing first if needed, but for now just add
        document.getElementById('experienceContainer').innerHTML = '';
        addExperienceField();
        const exp = document.querySelector('.experience-item');
        exp.querySelector('.exp-title').value = "Lead Recruiter";
        exp.querySelector('.exp-company').value = "TechFlow Systems";
        exp.querySelector('.exp-start').value = "2021";
        exp.querySelector('.exp-end').value = "Present";
        exp.querySelector('.exp-desc').value = "Leading a team of 5 recruiters. Doubled engineering headcount in 12 months.";

        // Add Mock Project
        document.getElementById('projectsContainer').innerHTML = '';
        addProjectField();
        const proj = document.querySelector('.project-item');
        proj.querySelector('.proj-name').value = "Global Hiring Initiative";
        proj.querySelector('.proj-role').value = "Project Lead";
        proj.querySelector('.proj-desc').value = "Standardized hiring processes across 4 international offices, reducing time-to-hire by 30%.";

        // Add Mock Job
        document.getElementById('jobsContainer').innerHTML = '';
        addJobField();
        const job = document.querySelector('.job-item');
        job.querySelector('.job-title').value = "Senior Backend Engineer";
        job.querySelector('.job-location').value = "Remote (US/Canada)";
        job.querySelector('.job-date').value = "2023-10-15";
        job.querySelector('.job-exp').value = "5+ Years";
        job.querySelector('.job-salary').value = "$160k - $200k";
        job.querySelector('.job-status').value = "Full Time";
        job.querySelector('.job-availability').value = "30 Days";
        job.querySelector('.job-skills').value = "Python, Django, PostgreSQL, AWS";
        job.querySelector('.job-desc').value = "We are looking for an experienced backend engineer to scale our core infrastructure.";
    };

    // Header Button
    document.getElementById('importLinkedInBtn').addEventListener('click', () => {
        populateMockData();
        alert("Mock data imported!");
    });

    // New Input Field Button
    document.getElementById('btnFetchLinkedin').addEventListener('click', () => {
        const url = document.getElementById('linkedinImportUrl').value;
        if (!url) {
            alert("Please enter a LinkedIn URL first.");
            return;
        }

        const btn = document.getElementById('btnFetchLinkedin');
        const originalText = btn.innerText;
        btn.innerText = "Fetching...";
        btn.disabled = true;

        setTimeout(() => {
            populateMockData();
            btn.innerText = "Success!";
            setTimeout(() => {
                btn.innerText = originalText;
                btn.disabled = false;
            }, 1500);
        }, 1500); // Simulate network delay
    });
});

function generatePortfolio() {
    // Collect Data
    const data = {
        personal: {
            name: document.getElementById('fullName').value,
            title: document.getElementById('jobTitle').value,
            about: document.getElementById('aboutMe').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            location: document.getElementById('location').value,
            image: document.getElementById('profileImage').value
        },
        social: {
            linkedin: document.getElementById('linkedinUrl').value,
            github: document.getElementById('githubUrl').value,
            website: document.getElementById('websiteUrl').value,
            portfolio: document.getElementById('portfolioUrl').value
        },
        skills: document.getElementById('skillsList').value.split(',').map(s => s.trim()).filter(s => s),
        experience: [],
        projects: [],
        jobs: []
    };

    // Collect Experience
    document.querySelectorAll('.experience-item').forEach(item => {
        data.experience.push({
            title: item.querySelector('.exp-title').value,
            company: item.querySelector('.exp-company').value,
            start: item.querySelector('.exp-start').value,
            end: item.querySelector('.exp-end').value,
            desc: item.querySelector('.exp-desc').value
        });
    });

    // Collect Projects
    document.querySelectorAll('.project-item').forEach(item => {
        data.projects.push({
            name: item.querySelector('.proj-name').value,
            role: item.querySelector('.proj-role').value,
            desc: item.querySelector('.proj-desc').value,
            link: item.querySelector('.proj-link').value
        });
    });

    // Collect Jobs
    document.querySelectorAll('.job-item').forEach(item => {
        data.jobs.push({
            title: item.querySelector('.job-title').value,
            location: item.querySelector('.job-location').value,
            date: item.querySelector('.job-date').value,
            exp: item.querySelector('.job-exp').value,
            salary: item.querySelector('.job-salary').value,
            status: item.querySelector('.job-status').value,
            availability: item.querySelector('.job-availability').value,
            skills: item.querySelector('.job-skills').value,
            desc: item.querySelector('.job-desc').value
        });
    });

    console.log('Generating Portfolio with Data:', data);

    // Create the HTML Content
    const portfolioHTML = createPortfolioHTML(data);

    // Download File
    downloadHTML(portfolioHTML, `${data.personal.name.replace(/\s+/g, '_')}_Portfolio.html`);
}

function downloadHTML(content, filename) {
    const blob = new Blob([content], { type: 'text/html' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
}

function createPortfolioHTML(data) {
    // This function will generate the full HTML string for the standalone portfolio
    // Using a template literal for simplicity

    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${data.personal.name} - Portfolio</title>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        :root {
            --primary: #2563eb;
            --bg: #ffffff;
            --text: #0f172a;
            --card: #ffffff;
            --border: #e2e8f0;
        }
        body { font-family: 'Outfit', sans-serif; background: var(--bg); color: var(--text); margin: 0; line-height: 1.6; }
        .container { max-width: 1100px; margin: 0 auto; padding: 2rem; }
        header { text-align: center; padding: 4rem 0; }
        .profile-img { width: 150px; height: 150px; border-radius: 50%; object-fit: cover; border: 4px solid var(--primary); margin-bottom: 1rem; }
        h1 { font-size: 3rem; margin-bottom: 0.5rem; }
        .title { color: var(--primary); font-size: 1.5rem; font-weight: 500; }
        .social-links { margin-top: 1.5rem; display: flex; justify-content: center; gap: 1rem; }
        .social-btn { background: var(--card); color: var(--text); border: 1px solid var(--border); padding: 0.5rem 1rem; border-radius: 2rem; text-decoration: none; transition: 0.3s; }
        .social-btn:hover { background: var(--primary); color: white; border-color: var(--primary); }
        
        section { margin-bottom: 4rem; }
        h2 { font-size: 2rem; border-bottom: 2px solid var(--primary); display: inline-block; margin-bottom: 2rem; padding-bottom: 0.5rem; }
        
        .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem; }
        .card { background: var(--card); padding: 2rem; border-radius: 1rem; border: 1px solid var(--border); transition: 0.3s; }
        .card:hover { transform: translateY(-5px); box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1); }
        
        .job-card { border-left: 4px solid var(--primary); }
        .job-header { display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem; }
        .job-title { font-size: 1.25rem; font-weight: 700; }
        .job-tag { background: rgba(37, 99, 235, 0.1); color: var(--primary); padding: 0.25rem 0.75rem; border-radius: 1rem; font-size: 0.8rem; }
        .job-details { display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem; font-size: 0.9rem; color: #64748b; margin-bottom: 1rem; }
        .apply-btn { display: inline-block; background: var(--primary); color: white; padding: 0.5rem 1.5rem; border-radius: 0.5rem; text-decoration: none; margin-top: 1rem; }
        
        .skill-tag { display: inline-block; background: var(--card); padding: 0.5rem 1rem; border-radius: 0.5rem; margin: 0.25rem; border: 1px solid var(--border); }
    </style>
</head>
<body>
    <div class="container">
        <header>
            ${data.personal.image ? `<img src="${data.personal.image}" class="profile-img" alt="Profile">` : ''}
            <h1>${data.personal.name}</h1>
            <p class="title">${data.personal.title}</p>
            <p>${data.personal.location} • ${data.personal.email} • ${data.personal.phone}</p>
            <div class="social-links">
                ${data.social.linkedin ? `<a href="${data.social.linkedin}" class="social-btn"><i class="fa-brands fa-linkedin"></i> LinkedIn</a>` : ''}
                ${data.social.github ? `<a href="${data.social.github}" class="social-btn"><i class="fa-brands fa-github"></i> GitHub</a>` : ''}
                ${data.social.website ? `<a href="${data.social.website}" class="social-btn"><i class="fa-solid fa-globe"></i> Website</a>` : ''}
            </div>
        </header>

        <section>
            <h2>About Me</h2>
            <p>${data.personal.about.replace(/\n/g, '<br>')}</p>
        </section>

        <section>
            <h2>Skills</h2>
            <div>
                ${data.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
            </div>
        </section>

        <section>
            <h2>Experience</h2>
            <div class="grid">
                ${data.experience.map(exp => `
                    <div class="card">
                        <h3>${exp.title}</h3>
                        <p style="color: var(--primary)">${exp.company}</p>
                        <p style="font-size: 0.9rem; color: #94a3b8">${exp.start} - ${exp.end}</p>
                        <p style="margin-top: 1rem">${exp.desc}</p>
                    </div>
                `).join('')}
            </div>
        </section>

        <section>
            <h2>Projects</h2>
            <div class="grid">
                ${data.projects.map(proj => `
                    <div class="card">
                        <h3>${proj.name}</h3>
                        <p style="color: var(--primary)">${proj.role}</p>
                        <p>${proj.desc}</p>
                        ${proj.link ? `<a href="${proj.link}" style="color: var(--primary); text-decoration: none; margin-top: 0.5rem; display: inline-block;">View Project &rarr;</a>` : ''}
                    </div>
                `).join('')}
            </div>
        </section>

        <section>
            <h2>Open Positions</h2>
            <div class="grid">
                ${data.jobs.map(job => `
                    <div class="card job-card">
                        <div class="job-header">
                            <div class="job-title">${job.title}</div>
                            <span class="job-tag">${job.status}</span>
                        </div>
                        <div class="job-details">
                            <div><i class="fa-solid fa-location-dot"></i> ${job.location}</div>
                            <div><i class="fa-regular fa-clock"></i> ${job.availability}</div>
                            <div><i class="fa-solid fa-money-bill"></i> ${job.salary}</div>
                            <div><i class="fa-solid fa-briefcase"></i> ${job.exp}</div>
                        </div>
                        <p>${job.desc}</p>
                        <div style="margin-top: 1rem; font-size: 0.9rem; color: #94a3b8">
                            <strong>Skills:</strong> ${job.skills}
                        </div>
                        <a href="mailto:${data.personal.email}?subject=Application for ${job.title}" class="apply-btn">Apply Now</a>
                    </div>
                `).join('')}
            </div>
        </section>
    </div>
</body>
</html>`;
}
