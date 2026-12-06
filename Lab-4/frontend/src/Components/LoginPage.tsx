import FormComponent from "./FormComponent";
import useAuthform from "../hooks/useAuthForm";

export default function LoginPage() {
    const auth = useAuthform("login")
    return <div>
        <FormComponent {...auth}  currentPage="login" nextPage="register"/>
    </div>
}