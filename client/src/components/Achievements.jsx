function Achievements() {

    const achievements = [

        {
            title:"Top 10 Finalist",
            event:"VVCE Hackathon",
            year:"2026"
        },

        {
            title:"Internship Completed",
            event:"InternPe",
            year:"2026"
        }

    ];

    return(

        <section className="achievements" id="achievements">

            <h2>Achievements</h2>

            <div className="achievement-container">

                {achievements.map((achievement)=>(

                    <div key={achievement.title} className="achievement-card">

                        <h3>{achievement.title}</h3>

                        <p>{achievement.event}</p>

                        <h4>{achievement.year}</h4>

                    </div>

                ))}

            </div>

        </section>

    );

}

export default Achievements;