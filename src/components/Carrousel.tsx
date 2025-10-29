import { useEffect, useState } from "react"
import image1 from "../assets/images/image1.png"
import image2 from "../assets/images/image2.png"
import image3 from "../assets/images/image3.png"
import image4 from "../assets/images/image4.png"
import { ArrowLeft, ArrowRight } from "lucide-react"

const listImages = [image1, image2, image3, image4]

export const Carrousel = () => {
    const [currentIndex, setCurrentIndex] = useState(0)

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) => prevIndex === listImages.length - 1 ? 0 : prevIndex + 1)
        }, 3000)
        return () => clearInterval(interval)
    }, [])

    return (
        <div className="max-w-lg">
            <img 
                src={listImages[currentIndex]} 
                alt="Imagem academia" 
            />
            <div className="flex items-center justify-between mt-2">
                <div className="flex gap-2">
                    {listImages.map((_, index) => (
                        <button key={index} className={`h-1 w-5 rounded-sm ${index === currentIndex ? "bg-[#FAFF00]" : "bg-[#FFFFFF]"}`}></button>
                    ))}
                </div>
                <div className="flex gap-2">
                    <button className="cursor-pointer">
                        <ArrowLeft className="w-5 h-5" />
                    </button>
                    <button className="cursor-pointer">
                        <ArrowRight className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </div>
    )
}