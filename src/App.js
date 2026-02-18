import React from "react";
import { useFormik } from "formik";

function App() {
  const formik = useFormik({
    initialValues: {
      email: "",
      password: ""
    },

    validate: (values) => {
      const errors = {};

      // Email validation
      if (!values.email) {
        errors.email = "field required";
      } else if (
        !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)
      ) {
        errors.email = "username should be an email";
      }

      // Password validation
      if (!values.password) {
        errors.password = "field required";
      }

      return errors;
    },

    onSubmit: (values) => {
      alert("Login Successful");
      console.log(values);
    }
  });

  return (
    <div>
      <h3>The app is ready! You can proceed with the task instructions.</h3>

      <form onSubmit={formik.handleSubmit}>
        {/* Email Field */}
        <div>
          <label>Email</label><br />
          <input
            type="text"
            id="emailField"
            name="email"
            onChange={formik.handleChange}
            value={formik.values.email}
          />
          {formik.errors.email && (
            <div id="emailError" style={{ color: "red" }}>
              {formik.errors.email}
            </div>
          )}
        </div>

        <br />

        {/* Password Field */}
        <div>
          <label>Password</label><br />
          <input
            type="password"
            id="pswField"
            name="password"
            onChange={formik.handleChange}
            value={formik.values.password}
          />
          {formik.errors.password && (
            <div id="pswError" style={{ color: "red" }}>
              {formik.errors.password}
            </div>
          )}
        </div>

        <br />

        {/* Submit Button */}
        <button type="submit" id="submitBtn">
          Submit
        </button>
      </form>
    </div>
  );
}

export default App;
