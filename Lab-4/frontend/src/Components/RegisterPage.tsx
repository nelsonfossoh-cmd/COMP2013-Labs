import FormComponent from "./FormComponent";
import useAuthform from "../hooks/useAuthForm";

export default function RegisterPage() {
    const auth = useAuthform("register")
    return <div>
        <FormComponent {...auth}  currentPage="register" nextPage="login"/>
    </div>
}