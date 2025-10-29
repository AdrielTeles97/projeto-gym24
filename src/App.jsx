import trainerImg from './assets/images/men-trainer.png'
import { Navbar } from './components/Navbar'
import { Reasons } from './components/Reasons/index'
import { MemberShip } from './components/Membership/index'
import { About } from "./components/About/index"
import { TrainersStaff } from "./components/TrainersStaff/index"
import { Footer } from "./components/Footer/index"

function App() {
    return (
        <main className="h-screen px-[220px]">
            <div className="absolute inset-0 z-50 px-[220px]">
                <Navbar />
            </div>
            <section className="flex gap-14">
                <div className="flex-1 flex flex-col justify-center gap-8">
                    <h1 className="font-medium text-6xl">
                        Free trial session <br /> with a trainer
                    </h1>
                    <button className="bg-[#FAFF00] w-[177px] h-[52px] text-black font-medium rounded-full">
                        Detailed
                    </button>
                </div>

                <div className="w-[55%] h-full overflow-hidden relative">
                    <img
                        src={trainerImg}
                        alt="Homem treinando"
                        className="h-screen w-full object-cover"
                    />

                    {/*overlay*/}
                    <div
                        className="absolute inset-0"
                        style={{
                            background: `linear-gradient(to top, black 0%, transparent 25%), linear-gradient(to left, black 0%, transparent 55%), linear-gradient(to right, black 0%, transparent 20%)`
                        }}
                    ></div>
                </div>
            </section>
            <Reasons />
            <MemberShip />
            <About />
            <TrainersStaff />
            <Footer />
            
        </main>
    )
}

export default App
