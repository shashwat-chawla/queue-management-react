import { useState } from "react";
import {FaUserPlus} from "react-icons/fa"

export default function QueueForm({onAdd}) {
    
        const [name,setName] = useState('');
        const[service, setService] = useState('');

        const handleSubmit = (e) =>{
            e.preventDefault()
            if(!name.trim() || ! service.trim() )return

            onAdd({name, service})
            setService('');
            setName('');
        }

       return (
        <>
          <form className="queue-form" onSubmit={handleSubmit}>
            <h2>add to queue</h2>
            <div className="form-group">
                <input placeholder="customer name" value={name} onChange={(e) => setName(e.target.value)} type="text" />
            </div>
            <div className="form-group">
                <select value={service} onChange={(e) => setService(e.target.value)}>
                    <option value="">Select Service</option>
                    <option value="consultation">Consultation</option>
                    <option value="support">support</option>
                    <option value="paymet">payment</option>
                </select>
            </div>
            <button  type="submit"> <FaUserPlus/> AddCustomer</button>
          </form>
        </>
       );

    

}