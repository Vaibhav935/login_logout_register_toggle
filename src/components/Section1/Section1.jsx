import NavBar from "./NavBar"
import Page1Content from "./Page1Content"

function Section1(props) {



    return (
        <div className="h-screen w-full">
            <NavBar logout={props.logout}/>
            <Page1Content data={props.users}/>
        </div>
    )
}

export default Section1