import {SignUp} from '@/components/clerk/SignUp'

const SignUpScreen = () => {
    return (
       <SignUp signInUrl={"/"} scheme={"numaflux"} homeUrl={"(protected)"}/>
    );
};

export default SignUpScreen;