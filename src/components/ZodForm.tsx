import { useForm } from "react-hook-form";
import { zodResolver } from '@hookform/resolvers/zod';
import {z} from 'zod';

const formSchema = z.object({
    name: z.string().min(3, "Minimum length should be 3").max(20, "Maximum length should be 20"),
    age: z.coerce.number().min(10, "Minimum Age should be 10").max(80, "Maximum Age should be 80"),
    password: z.string().min(5, "Minimum length should be 5").max(20, "Maximum length should be 20"),
    confirm: z.string(),
    email: z.email("Email is invalid")
}).refine((data) => data.password === data.confirm, {
    message: "Passwords don't match",
    path: ["confirm"], // path of error
  });

function ZodForm(){

    const {register, handleSubmit, formState: {errors}} = useForm({
        resolver: zodResolver(formSchema)
    });

    function submitForm(data){
        // localStorage.setItem(`${data.email}`, data)
        console.log(data);
    }

    return (
        <div>
            <form onSubmit={handleSubmit(submitForm)}>
            <div>
                <label htmlFor="first">Name: </label>
                <input id="first" {...register('name')} placeholder="Enter Name"/>
                {errors.name && <span>{errors.name.message}</span>}
            </div>
            
            <div>
                <label htmlFor="fourth">Email: </label>
                <input id="fourth" {...register('email')} placeholder="Enter Email"/>
                {errors.email && <span>{errors.email.message}</span>}
            </div>
            <div>
                <label htmlFor="second">Age: </label>
                <input type="number" id="second" {...register('age')} placeholder="Enter Age"/>
                {errors.age && <span>{errors.age.message}</span>}
            </div>

            <div>
                <label htmlFor="third">Password: </label>
                <input type="password" id="third" {...register('password')} placeholder="Enter Password"/>
                {errors.password && <span>{errors.password.message}</span>}
            </div>

            <div>
                <label htmlFor="fifth">Confirm Password: </label>
                <input type="password" id="fifth" {...register('confirm')} placeholder="Confirm Password"/>
                {errors.confirm && <span>{errors.confirm.message}</span>}
            </div>
             <button>Submit</button>
            </form>
        </div>
    )

}

export default ZodForm;

