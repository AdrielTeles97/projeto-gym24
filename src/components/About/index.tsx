import { Carrousel } from "../Carrousel"

export const About = () => {
    return (
        <section className="flex justify-center gap-32 mt-64 mb-32">
            {/*área de texto*/}
            <div className="space-y-8 max-w-lg">
                <h1 className="font-medium text-5xl">About us</h1>
                <p className="text-sm font-light">
                    Gym24 is a leading fitness center located near Grushevka
                    metro station, offering over 1500 sq. m of space dedicated
                    to top-of-the-line workout equipment from leading brands
                    such as Hammer Strength, Life Fitness, and TechnoGym.
                </p>
                <p className="text-sm font-light">
                    With affordable membership options, Gym24 is accessible to everyone who wants to reach their fitness goals, whether it's building strength, increasing endurance, or losing weight.
                </p>
                <p className="text-sm font-light">
                    Certified trainers at Gym24 provide expert guidance and support to develop personalized workout plans tailored to each individual's needs and goals. 
                </p>
            </div>
            {/*carrousel*/}
            <Carrousel />
        </section>
    )
}
