

export default function Services(){

    const services = ["Book Borrow","Group Discussions", "Book Trading" , "Companionship"]


    return(
        <>
        <h1>Map Ur Services here</h1>

        <ul>
            {services.map((ser,index) => (
                <li key={index}>  {ser}  </li>
            ))}
        </ul>
        
        
        </>
    );
}