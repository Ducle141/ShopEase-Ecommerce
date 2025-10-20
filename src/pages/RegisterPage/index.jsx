import React, { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import "./styles.css";
import { Link } from "react-router-dom";
// const RegisterPage = () => {
//   const [user, setUser] = useState({
//     firstName: "",
//     email: "",
//     mobilephone: "",
//     password: ""
//   });

//   const onChangeHandler = (event) => {
//     // console.log("on change");
//     setUser({
//         ...user,
//         [event.target.name]: event.target.value,
//     });
//   };
const RegisterPage = () => {
  //   const formik = useFormik({
  const initialValues = {
    firstName: "",
    email: "",
    mobile: "",
    password: "",
  };
  const onSubmit = (values) => {
    console.log("Form data", values);
  };
  // const validate = (values) => {
  //     let errors = {};
  //     if (!values.firstName) {
  //         errors.firstName = "first name is required";
  //     }
  //     if (!values.email) {
  //         errors.email = "email is required";
  //     } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)) {
  //         errors.email = "invalid email format";
  //     }
  //     if (!values.mobile) {
  //         errors.mobile = "mobile is required";
  //     } else if(values.mobile.length !== 10) {
  //         errors.mobile = "mobile must be 10 digits";
  //     }
  //     if (!values.password) {
  //         errors.password = "password is required";
  //     } else if (values.password.length < 6) {
  //         errors.password = "password must be at least 6 characters";
  //     }
  //     return errors;
  // }

  const validationSchema = Yup.object({
    firstName: Yup.string().required("first name is required"),
    email: Yup.string()
      .required("email is required")
      .email("invalid email format"),
    mobile: Yup.string()
      .required("mobile is required")
      .length(10, "mobile number must be 10 digits"),
    password: Yup.string()
      .required("password is required")
      .min(6, "password must be at least 6 characters"),
  });

  const formik = useFormik({
    initialValues,
    onSubmit,
    // validate
    validationSchema,
    validateOnMount: true,
  });

  return (
    <div className="container">
      <div className="row">
        <div className="col-md-3"></div>
        <div className="col-md-6">
          <div className="wrapper">
            <h2> Register</h2>
            <hr />
            <form onSubmit={formik.handleSubmit}>
              <div className="form-group">
                <label>First Name</label>
                <input
                  type="text"
                  name="firstName"
                  className={
                    formik.errors.firstName && formik.touched.firstName
                      ? "form-control is-invalid"
                      : "form-control"
                  }
                  value={formik.values.firstName}
                  onChange={formik.handleChange}
                  // value={user.firstName}
                  // onChange={onChangeHandler}
                  onBlur={formik.handleBlur}
                />
                {formik.errors.firstName ? (
                  <small className="text-danger">
                    {formik.errors.firstName}
                  </small>
                ) : null}
              </div>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="text"
                  id="t2"
                  name="email"
                  className={
                    formik.errors.email && formik.touched.email
                      ? "form-control is-invalid"
                      : "form-control"
                  }
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  // value={user.email}
                  // onChange={onChangeHandler}
                  onBlur={formik.handleBlur}
                />
                {formik.errors.email && formik.touched.email ? (
                  <small className="text-danger">{formik.errors.email}</small>
                ) : null}
              </div>
              <div className="form-group">
                <label>Mobile</label>
                <input
                  type="text"
                  name="mobile"
                  className={
                    formik.errors.mobile && formik.touched.mobile
                      ? "form-control is-invalid"
                      : "form-control"
                  }
                  value={formik.values.mobile}
                  onChange={formik.handleChange}
                  // value={user.email}
                  // onChange={onChangeHandler}
                  onBlur={formik.handleBlur}
                />
                {formik.errors.mobile && formik.touched.mobile ? (
                  <small className="text-danger">{formik.errors.mobile}</small>
                ) : null}
              </div>
              <div className="form-group">
                <label>Password</label>
                <input
                  type="password"
                  name="password"
                  className={
                    formik.errors.password && formik.touched.password
                      ? "form-control is-invalid"
                      : "form-control"
                  }
                  value={formik.values.password}
                  onChange={formik.handleChange}
                  // value={user.mobile}
                  // onChange={onChangeHandler}
                  onBlur={formik.handleBlur}
                />
                {formik.errors.password && formik.touched.password ? (
                  <small className="text-danger">
                    {formik.errors.password}
                  </small>
                ) : null}
              </div>
              <input
                type="submit"
                value="Register"
                className="btn btn-primary btn-block"
                disabled={!formik.isValid}
              />
            </form>
            <br />
            <p className="text-center mt-3">
              Already have an account?{" "}
              <Link to="/login" className="ml-2">
                {" "}
                Login{" "}
              </Link>
            </p>
          </div>
        </div>
        <div className="col-md-3"></div>
      </div>
    </div>
  );
};

export default RegisterPage;
