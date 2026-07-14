function Certificates() {
  return (
    <section className="certificates" id="certificates">

      <h1>Certificates</h1>

      <div className="certificate-container">

        <div className="certificate-card">
          <h2>Web Development</h2>

          <p>InternPe Internship</p>

          <a
            href="/certificates/Internpe.png"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button>View Certificate</button>
          </a>
        </div>

        <div className="certificate-card">
          <h2>Fundamentals of Machine Learning and Artificial Intelligence</h2>

          <p>AWS</p>

          <a
            href="/certificates/AWS.png"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button>View Certificate</button>
          </a>
        </div>

        <div className="certificate-card">
          <h2>Database and SQL</h2>

          <p>Infosys Springboard</p>

          <a
            href="/certificates/Database sql.png"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button>View Certificate</button>
          </a>
        </div>

      </div>

    </section>
  );
}

export default Certificates;