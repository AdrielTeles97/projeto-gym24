import { Mail, Phone } from "lucide-react"
import logo from "../../assets/images/gym24-logo.svg"
import instagraLogo from "../../assets/icons/instagram.svg"
import facebookLogo from "../../assets/icons/facebook.svg"
import twitterLogo from "../../assets/icons/twitter.png"
import youtubeLogo from "../../assets/icons/youtube.svg"

const logos = [instagraLogo, facebookLogo, twitterLogo, youtubeLogo]

export const Footer = () => {
    return (
        <section className="grid grid-cols-3 gap-56">
            <div className="space-y-5">
                <img 
                    src={logo} 
                    alt="Logo empresa" 
                />
                <p>
                    Build strength and confidence at our gym with state-of-the-art equipment, personalized training, and a motivating community
                </p>
            </div>
            <div className="space-y-5">
                <p className="font-bold text-lg">Address</p>
                <p>
                    Republic of Belarus <br />
                    Minsk city <br />
                    Dzerzhinsky Avenue 15
                </p>
            </div>
            <div className="space-y-5">
                <p className="font-bold text-lg">Contact</p>
                <div className="space-y-2">
                    <div className="flex gap-4">
                        <Phone />
                        <p>+375(44)-777-24-12</p>
                    </div>
                    <div className="flex gap-4">
                        <Mail />
                        <p>gym24@gmail.com</p>
                    </div>
                    <div className="flex gap-4 mt-5">
                        {logos.map((logo) => (
                            <img 
                                src={logo} 
                                alt="" />
                        ))}
                    </div>
                </div>

            </div>
        </section>
    )
}