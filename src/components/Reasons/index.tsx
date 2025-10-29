import halterIcon from "../../assets/icons/halter.png"
import meterIcon from "../../assets/icons/meter.png"
import stringsIcon from "../../assets/icons/strings.png"
import timerIcon from "../../assets/icons/timer.png"

export const Reasons = () => {
    return (
        <section className="space-y-32">
            <h2 className="font-medium text-5xl">Reasons to join</h2>
            <div className="grid grid-cols-2 gap-20">
                {/*icone halter*/}
                <div className="flex gap-8 items-center">
                    <img 
                        src={meterIcon} 
                        alt="Icone de meter" 
                        
                    />
                    <div className="space-y-4">
                        <p className="font-bold text-xl">15000 sq.m.</p>
                        <p className="max-w-md">
                            A spacious gym for sports  a safe distance between
                            exercise machines
                        </p>
                    </div>
                </div>
                {/*icone meter*/}
                <div className="flex gap-8 items-center">
                    <img 
                        src={halterIcon} 
                        alt="Icone de halter" 
                    />
                    <div className="space-y-4">
                        <p className="font-bold text-xl">More than 200 equipment</p>
                        <p className="max-w-md">
                            No queues at the simulators. Premium equipment from LifeStyle, Hammer Strength, TechnoGym.
                        </p>
                    </div>
                </div>
                {/*icone strings*/}
                <div className="flex gap-8 items-center">
                    <img 
                        src={stringsIcon} 
                        alt="Icone de strings" 
                    />
                    <div className="space-y-4">
                        <p className="font-bold text-xl">4 fitness zones</p>
                        <p className="max-w-md">
                            From cardio to functional and cycle. Separate area for boxing and mixed martial arts
                        </p>
                    </div>
                </div>
                {/*icone timer*/}
                <div className="flex gap-8 items-center">
                    <img 
                        src={timerIcon} 
                        alt="Icone de timer" 
                    />
                    <div className="space-y-4">
                        <p className="font-bold text-xl">Round-the-clock operation</p>
                        <p className="max-w-md">
                            The gym is open 24 hours a day, also works on all holidays and weekends
                        </p>
                    </div>
                </div> 
            </div>
        </section>
    )
}
