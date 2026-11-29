
function Hero() {
  return (
    <section id="home" className="hero section">
      <div className="hero-content">
        <div className="availablity">
          <span> </span>IT PROFESSIONAL
        </div>
        <p className="hello">Hello, I'm</p>
        <h1>
          Gopal 
          <span> Koli.</span>
        </h1>

        <h2>
          Computer Secience gradute &<span> MCA Student</span>
        </h2>

        <p className="herp-description">
          A passionate technology enthusiast with a background in Computer
          Science and currently pursuing MCA. DevOps , Cloud Computing, Observability and Automation.
          I enjoy exploring new technologies and building practical solutions to
          real-world problems.
        </p>

        <div className="hero-buttons">
            <a href="#projects" className="primary-btn">

                Explore My Work 

            </a>

            <a href="#contact" className="secondary-btn">
                Conatat Me
            </a>

        </div>

        <div className="social-links">
            <a
            href=""
            targe="_blank"
            rel="noreferrer"
            arial-label="GitHub"
            >
                
            </a>

            <a
            href=""
            target="_blank"
            rel="noreferrer"
            aria-label="LinkdIn"
            >
                
            </a>
        </div>
      </div>

      <div className="hero-visual">
        <div className="visual-card">
         
            <h3>Learn. Build.</h3>
            <h3>Innovate.</h3>
            <div className="terminal-line">
                <span>$</span>Whoami

            </div>
            <p>Gopal Bhika Koli</p>
            <div className="terminal-line">
                <span>$</span>Education
            </div>
            <p> Masters OF Computer Applications (MCA) </p>

             <div className="terminal-line" >
                <span>$</span>Interests
                </div> 
                <p>  DevOps | Cloud | Observablity | Automation </p> 
            <div className="terminal-line">
             <span>$</span> Status   
            </div>  
            <p className="success-text"> Always Learning & Growing...</p>

        </div>
      </div>
    </section>
  );
}

export default Hero;