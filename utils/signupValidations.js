import * as Yup from "yup"

export const signUpschema = Yup.object().shape({
    name: Yup.string()
        .required("Name is required.")
        .min(4, "Name should be more than 4 characters"),
    email: Yup.string()
        .required("Email is required.")
        .email("Invalid email format"),
    password: Yup.string()
        .required("Password is required.")
        .min(8, "Password must be at least 8 characters")
})

export const signInschema = Yup.object().shape({
    email: Yup.string()
        .required("Email is required.")
        .email("Invalid email format"),
    password: Yup.string()
        .required("Password is required.")
        .min(8, "Password must be at least 8 characters")
})
