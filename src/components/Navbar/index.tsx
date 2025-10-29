import logoImg from "../../assets/images/gym24-logo.svg"

export const Navbar = () => {
    return (
        <nav className="flex justify-between py-5 px-2">
            {/*logo*/}
            <div>
                <img 
                    src={logoImg}
                    alt="Logo empresa" 
                />
            </div>
            <ul className="flex gap-20">
                <li><a href="#">Advantages</a></li>
                <li><a href="#">Membership</a></li>
                <li><a href="#">About</a></li>
                <li><a href="#">Trainers</a></li>    
            </ul>
        </nav>
    )
}