import useAuthform from "../hooks/useAuthForm";
import AuthFormComponent from "./AuthFormComponent";

export default function RegisterPage() {
    const auth = useAuthform("register")
    return <div>
        <AuthFormComponent {...auth}  currentPage="register" nextPage="login"/>
    </div>
}