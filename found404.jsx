import { Link } from "react-router-dom";
function Found404(){
    return(
        <>
        <h1>404 Not found</h1>
        {/* <a href="/">Home</a> */}
        <Link to="/" className="btn btn-warning">Link to Home</Link>
        </>
    )
}
export default Found404;//export this function to use it in another component