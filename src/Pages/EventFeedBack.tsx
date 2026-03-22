import { useRef } from "react";



export default function (){
    interface Attributes{
        name:string;
        email:string;
        feedback:string;
    }
    const name = useRef<HTMLInputElement>(null);
    const email = useRef<HTMLInputElement>(null);
    const feedback = useRef<HTMLTextAreaElement>(null);


    const Submit = (e:React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (name.current && email.current && feedback.current){
            const data:Attributes={
                name: name.current.value,
                email: email.current.value,
                feedback: feedback.current.value,
            }
            console.log("The Uncontrolled Form", data );
            alert("The Response Have Been Submitted!")

            e.currentTarget.reset();
        }
    }

    return(
        <>
        <h1>Event Feedback Form (Uncontrolled)</h1>

        <form onSubmit={Submit}>
            <div>
                <label>Name</label>
                <input type="text" ref={name} placeholder="Name" />

            </div>
            <div>
                <label>Email</label>
                <input type="text" ref={email} placeholder="Email" />

            </div>
            <div>
                <label>FeedBack</label>
                <textarea ref={feedback} placeholder="FeedBack"></textarea>
                

            </div>
            <button>Summit Response</button>
            
        </form>
        
        

        </>
    );


}