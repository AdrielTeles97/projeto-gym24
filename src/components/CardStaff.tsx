import instagramLogo from '../assets/icons/instagram.svg'
import twitterLogo from '../assets/icons/twitter.png'
import youtubeLogo from '../assets/icons/youtube.svg'

const logos = [instagramLogo, twitterLogo, youtubeLogo]
export interface CardStaffProps {
    id?: string
    nome: string
    foto: string
}
export const CardStaff = ({ nome, foto }: CardStaffProps) => {
    return (
        <div className="bg-[#222222] rounded-3xl max-w-2xs px-4 py-4">
            <img src={foto} alt={`Staff ${nome}`} className="mx-auto" />
            <h3 className="text-center font-bold text-lg mt-2 mb-2">
                {nome}
            </h3>
            {/*social icons*/}
            <div className="flex justify-center gap-4">
                {logos.map(logo => (
                    <img src={logo} alt="Social icons" />
                ))}
            </div>
        </div>
    )
}
