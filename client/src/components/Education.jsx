function Education() {

    const education = [
        {
            degree:"Bachelor of Engineering",
            college:"SDM Institute of Technology, Ujire",
            year:"2023 - 2027",
            cgpa:"8.72 CGPA"
        }
    ];

    return(

        <section className="education" id="education">

            <h2>Education</h2>

            <div className="education-container">

                {education.map((item)=>(

                    <div key={item.degree} className="education-card">

                        <h3>{item.degree}</h3>

                        <h4>{item.college}</h4>

                        <p>{item.year}</p>

                        <h5>{item.cgpa}</h5>

                    </div>

                ))}

            </div>

        </section>

    );

}

export default Education;