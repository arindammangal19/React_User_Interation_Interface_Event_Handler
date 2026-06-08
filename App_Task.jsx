
    import {useState} from "react";

    function test()
    {
       const [name, setName] = useState("");
       const [info1, setInfo1] = useState("");

       const [address, setAddress] = useState("");
       const [info2, setInfo2] = useState("");

       const [email, setEmail] = useState("");
       const [info3, setInfo3] = useState("");

        const x = function()
                  {
                      setName(info1);
                      setInfo1("");

   	              setAddress(info2);
                      setInfo2("");

                      setEmail(info3);
                      setInfo3("");

                      alert("click ok!!!");
                  }; 

          return (
                     <div>

                        <h2>Welcome to Event Handler User Interaction Interface!!</h2>

                          {name ? <h2>Name: {name}</h2> : null}

                          {address ? <h2>Address: {address}</h2> : null}

	                  {email ? <h2>Email Id: {email}</h2> : null}

                         <input type="text" placeholder="Enter Your Name..." onChange={(e)=>setInfo1(e.target.value)} value={info1} />
 
                          <br/><br/>

		         <input type="text" placeholder="Enter Your Address..." onChange={(e)=>setInfo2(e.target.value)} value={info2} />
               
                           <br/><br/>

			<input type="text" placeholder="Enter Your Email..." onChange={(e)=>setInfo3(e.target.value)} value={info3} />
               
                           <br/><br/>

                          <button onMouseEnter={x}>Save</button>

                     </div>
                 );

    }

    export default test;