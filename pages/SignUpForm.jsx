import { useState } from "react"

const SignUpForm = ()=>{

    const initialState = {
        username: "",
        password: "",
        confirmPassword:"",

    }
    const [formData, SetFormData] = useState(initialState)

    const handleChange = (event)=>{
        SetFormData({...formData, [event.target.name]: event.target.value})
    }

    const handleSubmit = (event)=>{
        event.preventDefault()
        console.log('the form was submitted lil bro check the state')
    }

    return(
        <section>
            <h1>Sign up</h1>
            <form onSubmit={handleSubmit}>
                Username:
                <input type= 'text' name="username" value={formData.username} onChange={handleChange}/>
                Password:
                <input type= 'password' name="password" value={formData.password} onChange={handleChange}/>
                Confirm Password:
                <input type= 'password' name="confirmPassword" value={formData.confirmPassword} onChange={handleChange}/>
                <button type="submit">Sign Up</button>
            </form>
        </section>
    )
}
export default SignUpForm