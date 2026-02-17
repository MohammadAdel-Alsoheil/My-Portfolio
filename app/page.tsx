export default function Home() {
  return (
    <main className="min-h-screen bg-base-100">
      <div className="mx-auto grid min-h-screen w-full max-w-6xl grid-cols-1 gap-6 px-6 py-10 md:grid-cols-[280px_1fr]">
        <aside className="flex flex-col gap-6 md:sticky md:top-10 md:self-start">
          <div className="card bg-base-200 shadow-sm">
            <div className="card-body items-center text-center">
              <div className="avatar">
                <div className="w-28 rounded-full ring ring-base-300 ring-offset-4 ring-offset-base-100">
                  <img src="/my-image.jpeg" alt="Profile photo" />
                </div>
              </div>
              <div className="mt-3">
                <h1 className="text-2xl font-semibold">
                  Mohammad Adel El Sehayl
                </h1>
                <p className="text-sm opacity-70">
                  Student/ Software Engineer/ Math & Cryptography Enthusiast
                </p>
              </div>
              <a className="btn btn-primary btn-sm" href="/cv.pdf" download>
                Download CV
              </a>
            </div>
          </div>

          <div className="card bg-base-200 shadow-sm">
            <div className="card-body gap-3">
              <h2 className="text-sm font-semibold uppercase tracking-wide opacity-70">
                Contact & Links
              </h2>
              <div className="flex flex-col gap-2 text-sm">
                <span>
                  Email:{" "}
                  <a className="link" href="mailto:adel.alsoheil@gmail.com">
                    adel.alsoheil@gmail.com
                  </a>
                </span>
                <span>
                  LinkedIn:{" "}
                  <a
                    className="link"
                    href="https://www.linkedin.com/in/mohammad-adel-alsoheil-a45a98238/"
                  >
                    linkedin.com/in/Mohammad-Adel-Alsoheil
                  </a>
                </span>
                <span>
                  GitHub:{" "}
                  <a
                    className="link"
                    href="https://github.com/MohammadAdel-Alsoheil"
                  >
                    github.com/MohammadAdel-Alsoheil
                  </a>
                </span>
                <span>
                  LeetCode:{" "}
                  <a className="link" href="https://leetcode.com/u/alsoheilm/">
                    leetcode.com/alsoheilm
                  </a>
                </span>
                <span>
                  YouTube:{" "}
                  <a
                    className="link"
                    href="https://www.youtube.com/@TheCsTutor-qk3uy"
                  >
                    youtube.com/TheCsTutor-qk3uy
                  </a>
                </span>
                <span>Location: Bath, United Kingdom</span>
              </div>
            </div>
          </div>
        </aside>

        <section className="card bg-base-200 shadow-sm">
          <div className="card-body">
            <div className="max-h-[calc(100vh-5rem)] overflow-y-auto pr-2">
              <div className="space-y-10">
                <div>
                  <h2 className="text-xl font-semibold">Education</h2>
                  <ul className="mt-3 space-y-3 text-sm">
                    <li className="flex flex-wrap items-baseline justify-between gap-2">
                      <span>
                        <strong>University of Bath (UoB)</strong> — MSc Computer
                        Science, CMA CGM Excellence Fund Scholar
                      </span>
                      <span className="badge badge-ghost">2025 - 2026</span>
                    </li>
                    <li className="flex flex-wrap items-baseline justify-between gap-2">
                      <span>
                        <strong>Lebanese American University (LAU)</strong> —
                        BSc Computer Science, Minor Mathematics, USAID Scholar
                      </span>
                      <span className="badge badge-ghost">2022 - 2025</span>
                    </li>
                    <li className="text-xs opacity-80">
                      <strong>Key courses:</strong> Algorithms &amp; Data
                      Structures, Parallel Prog/Multic.&amp;Cluster,
                      Cryptography &amp; Data Security, Abstract Algebra
                    </li>
                    <li className="text-xs opacity-80">
                      <strong>GPA:</strong> 3.76/4 · <strong>MGPA:</strong>{" "}
                      3.88/4 (Honors Program Alumni)
                    </li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-xl font-semibold">Publications</h2>
                  <ul className="mt-3 space-y-2 text-sm">
                    <a href="https://doi.org/10.1080/23742917.2026.2625461">
                      <li className="flex flex-wrap items-baseline justify-between gap-2">
                        El Sehayl, M. A., Almaaz, A., Mershad, K., & Abbas, N.
                        (2026). Optimizing and securing the IPFS protocol using
                        a parallelized AES-256 GCM engine. Journal of Cyber
                        Security Technology, 1–21.
                        https://doi.org/10.1080/23742917.2026.2625461
                      </li>
                    </a>
                  </ul>
                </div>

                <div>
                  <h2 className="text-xl font-semibold">Employment</h2>
                  <ul className="mt-3 space-y-3 text-sm">
                    <li className="flex flex-wrap items-baseline justify-between gap-2">
                      <span>
                        <strong>Tecfrac / Whish Money</strong> — Software
                        Developer (Full Time)
                      </span>
                      <span className="badge badge-ghost">Jul - Sep 2025</span>
                    </li>
                    <li className="text-sm opacity-80">
                      Java + Spring Boot; migrated Apache HTTP library,
                      dockerized backend, wrote integration tests with Test
                      Containers, refactored backend code.
                    </li>
                    <li className="flex flex-wrap items-baseline justify-between gap-2">
                      <span>
                        <strong>Noema Consulting</strong> — Software Engineer
                        (Remote Internship)
                      </span>
                      <span className="badge badge-ghost">Jun - Sep 2024</span>
                    </li>
                    <li className="text-sm opacity-80">
                      Built microservices with Spring Boot, Kafka, MongoDB and
                      GraphQL; dockerized and deployed to Azure Kubernetes.
                    </li>
                    <li className="flex flex-wrap items-baseline justify-between gap-2">
                      <span>
                        <strong>Tutor (Volunteer)</strong> — Independent
                      </span>
                      <span className="badge badge-ghost">2022 - 2025</span>
                    </li>
                    <li className="text-sm opacity-80">
                      Taught AI, Python, Java, DSA; Calculus, Discrete Math,
                      Linear Algebra.
                    </li>
                    <li className="flex flex-wrap items-baseline justify-between gap-2">
                      <span>
                        <strong>Tutor (Volunteer)</strong> — Orphanage in
                        Lebanon
                      </span>
                      <span className="badge badge-ghost">2022 - 2023</span>
                    </li>
                    <li className="text-sm opacity-80">
                      Taught English and Math to 2nd grade students.
                    </li>
                    <li className="flex flex-wrap items-baseline justify-between gap-2">
                      <span>
                        <strong>YouTube</strong> — CS Content Creator
                      </span>
                      <span className="badge badge-ghost">2024 - Present</span>
                    </li>
                    <li className="text-sm opacity-80">
                      Videos on DSA, Backtracking, Sorting, and Theory of
                      Computation.
                    </li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-xl font-semibold">Projects</h2>
                  <ul className="mt-3 space-y-2 text-sm">
                    <a
                      className="block"
                      href="https://chaletapp--heavenchaletdb.europe-west4.hosted.app/"
                    >
                      <li className="space-y-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span>
                            <strong>Heaven Chalet Booking System</strong> — Real
                            Deployed System{" "}
                          </span>
                          <span className="badge badge-ghost">June 2025</span>
                        </div>
                        <div className="text-sm opacity-80">
                          Deployed chalet booking web app to facilitate the
                          booking process for people, I used Next.js & Firebase
                          for (Authentication & Firestore).
                        </div>
                      </li>
                    </a>

                    <a
                      className="block"
                      href="https://github.com/MohammadAdel-Alsoheil/Ascon-AEAD128"
                    >
                      <li className="space-y-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span>
                            <strong>ASCON Lightweight Encryption</strong> —
                            Golang implementation{" "}
                          </span>
                          <span className="badge badge-ghost">Jan 2026</span>
                        </div>
                        <div className="text-sm opacity-80">
                          Go implementation of the ASCON AEAD-128 cipher for
                          better understanding of the encryption mechanism .
                        </div>
                      </li>
                    </a>

                    <a
                      className="block"
                      href="https://github.com/MohammadAdel-Alsoheil/Sudoku-Solver"
                    >
                      <li className="space-y-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span>
                            <strong>Sudoku Solver</strong> — PnP + Heuristic
                            Backtracking
                          </span>
                          <span className="badge badge-ghost">Oct 2025</span>
                        </div>
                        <div className="text-sm opacity-80">
                          Sudoku solver using pruning plus heuristic-guided
                          backtracking that resulted in under 1 second time for
                          solving hard Sudokus.
                        </div>
                      </li>
                    </a>

                    <a
                      className="block"
                      href="https://github.com/MohammadAdel-Alsoheil/FCMS-Football-Club-Management-System-"
                    >
                      <li className="space-y-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span>
                            <strong>
                              Football Club Management System (FCMS)
                            </strong>{" "}
                          </span>
                          <span className="badge badge-ghost">
                            Jan - Apr 2024
                          </span>
                        </div>
                        <div className="text-sm opacity-80">
                          Management system for Leipzig football club and
                          operations supporting posting system, ticketing, Next
                          games, and Club store with payment in Stripe. We used
                          Django (MVC) to build the application .
                        </div>
                      </li>
                    </a>

                    <a
                      className="block"
                      href="https://github.com/MohammadAdel-Alsoheil/AES-Paralelized"
                    >
                      <li className="space-y-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span>
                            <strong>Parallelizing AES</strong>
                          </span>
                          <span className="badge badge-ghost">Nov 2024</span>
                        </div>
                        <div className="text-sm opacity-80">
                          Parallelized AES implementation for faster encryption
                          in Galois Counter Mode using various parallelization
                          methods including MPI, OpenMP, and Cuda C++. The
                          parallelizatiopn mainly targeted the GHASH and GCTR
                          functions
                        </div>
                      </li>
                    </a>

                    <li className="space-y-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span>
                          <strong>Web Deployment</strong> — AWS ECS, ALB, API
                          Gateway
                        </span>
                        <span className="badge badge-ghost">Apr 2025</span>
                      </div>
                      <div className="text-sm opacity-80">
                        Deployed a web backend with ECS, ALB, and API Gateway in
                        AWS cloud which futrthered strengthend our Devops
                        knoweldge of Containerization and CI/CD.
                      </div>
                    </li>

                    <a
                      className="block"
                      href="https://drive.google.com/file/d/1siWk6rgQob5Thdyt2AGkZXoEhprahUSv/view"
                    >
                      <li className="space-y-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span>
                            <strong>Securing IoT using Blockchain</strong>
                          </span>
                          <span className="badge badge-ghost">Nov 2024</span>
                        </div>
                        <div className="text-sm opacity-80">
                          Report on blockchain-based security for IoT systems to
                          solve ineffecient storage in IoT securely.
                        </div>
                      </li>
                    </a>

                    <a
                      className="block"
                      href="https://github.com/MohammadAdel-Alsoheil/OnlineVotingSystem"
                    >
                      <li className="space-y-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span>
                            <strong>Online Voting System</strong>
                          </span>
                          <span className="badge badge-ghost">Nov 2024</span>
                        </div>
                        <div className="text-sm opacity-80">
                          Blockchain-based voting system with Spring Boot,
                          React, MongoDB, and MetaMask that maintains integrity
                          and confidentiality of the voting operation .
                        </div>
                      </li>
                    </a>
                    <a
                      className="block"
                      href="https://github.com/MohammadAdel-Alsoheil/E-commerce-web-python"
                    >
                      <li className="space-y-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span>
                            <strong>E-commerce Website</strong>
                          </span>
                          <span className="badge badge-ghost">Jun 2023</span>
                        </div>
                        <div className="text-sm opacity-80">
                          Python-based e-commerce web app using Django that was
                          part of the CS50 Harvard certification.
                        </div>
                      </li>
                    </a>
                    <a
                      className="block"
                      href="https://github.com/MohammadAdel-Alsoheil/spaceCompany_database-MySQL-"
                    >
                      <li className="space-y-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span>
                            <strong>Space Company Database</strong>
                          </span>
                          <span className="badge badge-ghost">Nov 2023</span>
                        </div>
                        <div className="text-sm opacity-80">
                          MySQL database design for a space company scenario
                          that incldudes queries of various types (DDL, DQL,
                          DML). Also. the project includes triggers to help sync
                          data.
                        </div>
                      </li>
                    </a>
                  </ul>
                </div>

                <div>
                  <h2 className="text-xl font-semibold">Skills</h2>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-sm">
                    <li>
                      <strong>Languages:</strong> Java, Python, C++, C, Golang,
                      JavaScript, SQL
                    </li>
                    <li>
                      <strong>Frameworks &amp; Tools:</strong> Spring Boot,
                      Django, React, Redis, MongoDB, GraphQL, Git, Bash
                    </li>
                    <li>
                      <strong>Security:</strong> Nmap, Burp Suite
                    </li>
                    <li>
                      <strong>Platforms:</strong> Linux, Windows, Cloud
                      Computing (Development)
                    </li>
                    <li>
                      <strong>Productivity:</strong> MS Office (Word, Excel,
                      PowerPoint)
                    </li>
                    <li>
                      <strong>Languages spoken:</strong> Arabic (Native),
                      English (Fluent)
                    </li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-xl font-semibold">
                    Awards and Certifications
                  </h2>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-sm">
                    <a href="https://learn.microsoft.com/en-us/users/MohammadAdelAlsoheil-4391/credentials/E097523C8801971E">
                      <li>Microsoft Azure Developer Associate AZ-204</li>
                    </a>
                    <a href="https://drive.google.com/file/d/1ackxCeN4jFAzSrjJlBZP1R8hk8Tnc3Do/view">
                      <li>Harvard CS50 Web Developement Certification</li>
                    </a>
                    <a href="https://www.udemy.com/certificate/UC-e099a89b-83a5-427f-ba71-ee7f001ba3dc/">
                      <li>Spring Boot 3, Spring 6 & Hibernate for Beginners</li>
                    </a>
                    <a href="https://drive.google.com/file/d/1C0iAfxyBWWUyQALVq8fYrFQ_exRw2bo3/view">
                      <li>
                        Fundamentals of Accelerated Computing with CUDA C/C++
                      </li>
                    </a>
                    <a href="https://www.codecademy.com/profiles/mohammadAdelAlsoheil3445276115">
                      <li>
                        Early Programming Career Codecademy certifications (C++,
                        Java, Python3, Sorting Algorithms)
                      </li>
                    </a>
                    <a href="https://drive.google.com/file/d/1mVPlzuF7hqgKQN3IixzaVPJ02g6MXOjG/view">
                      <li>
                        Phoenicia University Model United Nations Diplomacy
                        Award
                      </li>
                    </a>
                    <a href="https://drive.google.com/file/d/1YuQCkbtTBmwAUrd4m4nRW-JOGFrPAQEE/view">
                      <li>
                        Lebanese Gold Medal for the Yearly Science Competition
                      </li>
                    </a>
                  </ul>
                </div>
                <div>
                  <h2 className="text-xl font-semibold">Workshops</h2>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-sm">
                    <li>
                      Attended LAU and USAID workshops on{" "}
                      <strong>Team Building</strong> and{" "}
                      <strong>Cybersecurity</strong>.
                    </li>
                    <li>
                      <strong>Public Speaking</strong> (Feb 2023) — Beirut &amp;
                      Byblos campuses.
                    </li>
                    <li>
                      <strong>Communication &amp; Negotiation Skills</strong>{" "}
                      (Nov 2022) — Byblos campus.
                    </li>
                    <li>
                      <strong>
                        Developing Critical &amp; Analytical Thinking
                      </strong>{" "}
                      (Mar 2023) — Beirut &amp; Byblos campuses.
                    </li>
                    <li>
                      <strong>Digital Marketing &amp; Social Media</strong> (Oct
                      2023) — Beirut &amp; Byblos campuses.
                    </li>
                    <li>
                      <strong>Innovation in Social Impact</strong> (Sep 2023) —
                      Beirut &amp; Byblos campuses.
                    </li>
                    <li>
                      <strong>Mobile Filmmaking</strong> (Sep 2023) — Beirut
                      campus.
                    </li>
                    <li>
                      <strong>Time Management &amp; Study Skills</strong> (Sep
                      2022) — Beirut &amp; Byblos campuses.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
