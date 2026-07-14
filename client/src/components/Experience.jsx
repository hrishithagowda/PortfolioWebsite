function Experience() {

    const experiences = [

        {
            company:"InternPe",
            role:"Frontend Developer Intern",
            duration:"Feb 2026 - Mar 2026",
            description:"Developed interactive web applications including Tic Tac Toe, Snake Game and Connect Four.",
            technologies:"React, JavaScript, HTML,CSS"
        }

    ];

    return(

        <section className="experience" id="experience">

            <h2>Experience</h2>

            <div className="experience-container">

                {experiences.map((experience)=>(

                    <div key={experience.company} className="experience-card">

                        <h3>{experience.role}</h3>

                        <h4>{experience.company}</h4>

                        <p>{experience.duration}</p>

                        <p>{experience.description}</p>

                        <h5>{experience.technologies}</h5>

                    </div>

                ))}

            </div>

        </section>

    );

}

export default Experience;