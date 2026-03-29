import { useEffect } from "react"
import SearchInput from "./SearchInput"
import ProfileCards from "./ProfileCards"

function ProfileArchive() {

    useEffect(() => {

        var searchInput = document.getElementById("userSearch")

        if (!searchInput) return

        const handleSearch = () => {

            var filter = searchInput.value.toLowerCase()

            var cards = document.querySelectorAll(".profileCard")

            cards.forEach((card) => {

                var heading = card.querySelector("h3")

                if (!heading) return

                var name = heading.textContent.toLowerCase()

                if (name.includes(filter)) {
                    card.style.display = "flex"
                } else {
                    card.style.display = "none"
                }
            })
        }

        searchInput.addEventListener("keyup", handleSearch)

        return () => {
            searchInput.removeEventListener("keyup", handleSearch)
        }

    }, [])

    return (
        <section className="profileArchive">
            <SearchInput />
            <ProfileCards />
        </section>
    )
}

export default ProfileArchive