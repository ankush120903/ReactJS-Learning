import { useForm } from "react-hook-form"
import { zodResolver } from '@hookform/resolvers/zod';
import {z} from 'zod'

//defining schema for zod
const formSchema = z.object({
    name : z.string().min(3,"Minimum length should be 3").max(30, "Maximum length should be 30"),
    age : z.coerce.number().min(10,"Minimum age should be 10").max(90,"Maximum age should be 90"),
    password : z.string().min(3,"Minimum length should be 3").max(10, "Maximum length should be 10"),
})

function Zodform(){
    const {register, handleSubmit, formState: {errors}} = useForm({
        resolver: zodResolver(formSchema)
    });

    function submitForm(data){
        console.log(data);
    }

    console.log("render");

    return(
        <>
        <form onSubmit={handleSubmit(submitForm)}>
        <div>
            <label htmlFor="first">Name : </label>
            <input id="first" {...register('name')}/>
        </div>

        <div>
            <label htmlFor="second">Age : </label>
            <input id="second" {...register('age')}/>
        </div>

        <div>
            <label htmlFor="third">Password : </label>
            <input type="password" id="third" {...register('password')}/>
            
        </div>
        
        <button> Submit </button>
        </form>
        </>
    )
}

export default Zodform;