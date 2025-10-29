import { CardMembership } from "../CardMembership"

interface MemberShipPlan {
    id: string
    title: string
    price: number
    advantages: string[]
    popular?: boolean 
}

const memberShipPlans: MemberShipPlan[] = [
    {
        id: "2",
        title: "Pass ‘Easy Start’ ",
        price: 119,
        advantages: [
            "Visit without restrictions 24/7",
            "Individual training program",
            "Access to the VTRAINER application",
            "Trainer support"
        ]
    },
    {
        id: "3",
        title: "Pass ‘Free Time’ ",
        price: 49,
        advantages: [
            "The entrance time to the gym is from 14:00 to 16:00",
            "Without suspension of gym membership",
            "The trainer on duty will introduce you to the gym"
        ]

    },
    {
        id: "3",
        title: "Pass ‘1 Month 24/7’ ",
        price: 85,
        advantages: [
            "Visit without restrictions 24/7", 
            "The trainer on duty will introduce you to the gym"
        ]
    },
    {
        id: "4",
        title: "Pass ‘In Shape (AM)’ ",
        price: 165,
        advantages: [
            "Training in mini-groups until 14:00",
            "Without suspension of gym membership",
            "Classes with a trainer in a mini-group 3 times a week",
        ]
    },
    {
        id: "5",
        title: "Pass ‘In Shape (PM)’ ",
        price: 195,
        advantages: [
            "Training in mini-groups until 17:00",
            "Without suspension of gym membership",
            "Classes with a trainer in a mini-group 3 times a week",
        ]
    }
]

export const MemberShip = () => {
    return (
        <section className="mt-60">
            <h1 className="font-medium text-5xl text-center">Gym membership</h1>
            <div className="grid grid-cols-3 justify-items-center gap-14 max-w-5xl mx-auto mt-10 items-stretch">
                {memberShipPlans.map((plan) => (
                    <div className="h-full">
                        <CardMembership 
                            key={plan.id}
                            title={plan.title}
                            price={plan.price}
                            advantages={plan.advantages}
                            popular={plan.popular ?? false}
                        />
                    </div>
                ))}
            </div>
        </section>
    )
}