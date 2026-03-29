import p1 from "../assets/images/p1.avif"
import p2 from "../assets/images/p2.jpg"
import p3 from "../assets/images/p3.avif"
import p4 from "../assets/images/p4.jpg"
import p5 from "../assets/images/p5.avif"
import p6 from "../assets/images/p6.png"

function ProfileCards() {

    var profileList = [
        {
            name: "Jessica Koel",
            message: "Hey, Joel. I here to help you out please ...",
            time: "11:26",
            profilePic: p1
        },
        {
            name: "Michael Lee",
            message: "Are we still meeting tomorrow?",
            time: "10:15",
            profilePic: p2
        },
        {
            name: "Sophia Turner",
            message: "I’ve sent you the files. Check once.",
            time: "09:48",
            profilePic: p3
        },
        {
            name: "Daniel Smith",
            message: "Let me know when you're free.",
            time: "Yesterday",
            profilePic: p4
        },
        {
            name: "Emma Watson",
            message: "That sounds like a great idea!",
            time: "Yesterday",
            profilePic: p5
        },
        {
            name: "Chris Evans",
            message: "Call me when you reach home.",
            time: "Monday",
            profilePic: p6
        }
    ]

    return (
        <section className="profile">
            {profileList.map((item, index) => (
                <article className="profileCard" key={index}>
                    <div className="profile__content">
                        <img className="profilePic" src={item.profilePic} alt={item.name} />
                        <div>
                            <h3>{item.name}</h3>
                            <p>{item.message}</p>
                        </div>
                    </div>

                    <div className="timeing">
                        <p>{item.time}</p>
                        <img
                            className="favImg"
                            src="https://t3.ftcdn.net/jpg/18/64/74/68/360_F_1864746820_7TiAWgNJkZQC8GijWMD8GbElFNhnf02G.jpg"
                            alt="favourite"
                        />
                    </div>
                </article>
            ))}
        </section>
    )
}

export default ProfileCards