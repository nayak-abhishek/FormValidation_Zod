import { useForm } from "react-hook-form"

function Form(){

    const {register, handleSubmit, formState: {errors}} = useForm();

    function submitForm(data){

        console.log(data);
    }
    return (
        <div>
            <form onSubmit={handleSubmit(submitForm)}>
            <div>
                <label htmlFor="first">Name: </label>
                <input id="first" {...register('name', 
                    {required: "Name can't be empty"}
                )} />
                {errors.name && <span>{errors.name.message}</span>}
            </div>
            <div>
                <label htmlFor="second">Age: </label>
                <input id="second" {...register('age', 
                    {
                        min: {
                            value: 10,
                            message: "Minimum Age should be 10"
                        },
                        max: {
                            value: 80,
                            message: "Maximum Age should be 80"
                        }
                    }
                )} />
                {errors.age && <span>{errors.age.message}</span>}
            </div>

            <div>
                <label htmlFor="third">Password: </label>
                <input type="password" id="third" {...register('password', 
                    {
                        minLength: {
                            value: 5,
                            message: "Minimum Length of password should be 5"
                        },
                        maxLength: {
                            value: 20,
                            message: "Maximum Length of password should be 20"
                        }
                    }
                )} />
                {errors.password && <span>{errors.password.message}</span>}
            </div>

             <button>Submit</button>
            </form>
        </div>
    )

}

export default Form;



















// import React, { useState } from 'react'

// const Form = () => {

//   const [name, setName] = useState('');
//   const [age, setAge] = useState('');
//   const [password, setPassword] = useState('');

//   function handleSubmit(e){

//     e.preventDefault();
//     console.log(name);
//     console.log(age);
//     console.log(password)
//   }
//   return (
//     <div>
//         <form onSubmit={handleSubmit}>
//             <div>
//                 <input type="text" value={name} onChange={(e)=>setName(e.target.value)}/>
//             </div>
//             <div>
//                 <input type="number" value={age} onChange={(e)=>setAge(e.target.value)}/>
//             </div>
//              <div>
//                 <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)}/>
//             </div>
//             <button>Submit</button>
//         </form>
//     </div>
//   )
// }

// export default Form