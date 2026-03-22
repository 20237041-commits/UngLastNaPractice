import { useState } from "react";


export default function BookRequest (){
    const [thelist,EditList] = useState <any[]>([]);
    const [book,EditBook] = useState ({
        name:"",
        author:"",
        tittle:"",
        reason:""
    })

    const InputHandling =(e:React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const {name, value} = e.target;
        EditBook((prev) => ({
            ...prev,
            [name]:value,
        }))
    }

    const ButtonHandling = (e:React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        EditList((list) => [...list,book]);
        EditBook({name:"",author:"",tittle:"",reason:""});
        alert("The Request Have Been Submmited");
    }

    return(
        <>
        <h1>What Book Are you gonna Borrow</h1>

        <form onSubmit={ButtonHandling}>
            <div>
                <label>name</label>
                <input type="text" value={book.name} name="name" placeholder="Name" onChange={InputHandling} />
            </div>
            <div>
                <label>Author</label>
                <input type="text" value={book.author} name="author" placeholder="Author" onChange={InputHandling} />
            </div>
            <div>
                <label>Title</label>
                <input type="text" value={book.tittle} name="tittle" placeholder="Tittle" onChange={InputHandling} />
            </div>
            <div>
                <label>Reason</label>
                <textarea value={book.reason} name="reason" placeholder="Reason" onChange={InputHandling}> </textarea>
                
            </div>
            <button>Submmit Request</button>
        </form>
        <br />
        <br />

        <table>
            <tr>
                <th>Name</th>
                <th>Author</th>
                <th>Tittle</th>
                <th>Reason</th>
            </tr>
            
            {thelist.map((boo,index) => (
                <tr key={index}>
                    <td>{boo.name}</td>
                    <td>{boo.author}</td>
                    <td>{boo.tittle}</td>  
                    <td>{boo.reason}</td>
                </tr>
            ))}
           
        </table>




        </>
    );


}