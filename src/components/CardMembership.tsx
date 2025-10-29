import { CircleCheck } from 'lucide-react'

interface CardMembershipProps {
    title: string
    price: number
    advantages: string[]
    popular: boolean
}

export const CardMembership = ({ title, price, advantages, popular }: CardMembershipProps) => {
    return (
        <div className={`bg-[#222222] w-2xs rounded-xl py-6 relative h-full ${popular ? 'ring-2 ring-[#FAFF00]' : ''}`}>
            {popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-[#FAFF00] text-black px-4 py-1 rounded-full text-sm font-medium">
                        Mais popular
                    </span>
                </div>
            )}
            {/*card body*/}
            <div className="px-4 py-4 space-y-4">
                <h3 className="font-bold text-lg text-center">{title}</h3>
                <span className="font-medium text-2xl block text-center">
                    $ {price}
                </span>
            </div>
            <div className="h-[2px] w-full bg-black mb-7"></div>
            {/*list*/}
            <div className="space-y-4">
                {advantages.map((vanta, index) => (
                    <div className="flex gap-3 items-center justify-center px-6" key={index}>
                    <CircleCheck className="max-w-10 max-h-10 shrink-0" />
                    <p className="font-light text-base">
                            {vanta}
                    </p>
                </div>

                ))}
                
            </div>
            <div>
                <button className="bg-[#FAFF00] rounded-4xl text-black text-center w-[107px] h-[30px] mx-auto block mt-14 font-light  cursor-pointer">
                    Buy
                </button>
            </div>
        </div>
    )
}
