import {Link} from 'react-router-dom'

export default function (){

    return(
        <>
        <div className='navbar'>
            

            <Link to='/Home'>Home</Link>
            <Link to='About'>About</Link>
            <Link to='/Services'>Services</Link>
            <Link to='/Contact'>Contact</Link>
            <Link to='/BookRequest'>Book Request</Link>
            <Link to='EventFeedBack'>EventFeedback</Link>


        </div>
        

        
        </>
    );
}