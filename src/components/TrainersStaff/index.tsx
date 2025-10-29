import staff1 from "../../assets/images/staff_1.png"
import staff2 from "../../assets/images/staff_2.png"
import staff3 from "../../assets/images/staff_3.png"
import staff4 from "../../assets/images/staff_4.png"
import staff5 from "../../assets/images/staff_5.png"
import staff6 from "../../assets/images/staff_6.png"
import staff7 from "../../assets/images/staff_7.png"
import staff8 from "../../assets/images/staff_8.png"
import { CardStaff, CardStaffProps } from "../CardStaff"

const trainers: CardStaffProps[] = [
    {
        id: "1",
        nome: "Victoria Shurpik",
        foto: staff1
    },
    {
        id: "2",
        nome: "Elizabeth Lavrinenko",
        foto: staff2
    },
    {
        id: "3",
        nome: "Ivan Gladkikh",
        foto: staff3
    },
    {
        id: "4",
        nome: "Lyudmila Sabilo",
        foto: staff4
    },
    {
        id: "5",
        nome: "Evgeny Gurkov",
        foto: staff5
    },
    {
        id: "6",
        nome: "Anatoly Prytytsky",
        foto: staff6
    },
    {
        id: "7",
        nome: "Victor Ludkovich",
        foto: staff7
    },
    {
        id: "7",
        nome: "Maria Masyak",
        foto: staff8
    }
]

export const TrainersStaff = () => {
    return (
        <section className="max-w-7xl mx-auto px-4 mb-20">
            <h2 className="text-center font-medium text-5xl mb-10">Trainers staff</h2>
            <div className="grid grid-cols-4 gap-y-6">
                {trainers.map((trainer) => (
                    <CardStaff
                        key={trainer.id}
                        nome={trainer.nome}
                        foto={trainer.foto}
                    />
                ))}
            </div>
        </section>
    )
}
