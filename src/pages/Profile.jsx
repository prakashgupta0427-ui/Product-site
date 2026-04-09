import React, { useState } from "react";
import HomeLayout from "./layouts/HomeLayout";
import { Link, useNavigate } from "react-router-dom";
import { Key } from "lucide-react";

const Profile = () => {
  const [username, setusername] = useState("");
  const [password, setpassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    fetch("https://dummyjson.com/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: username,
        password: password,
        expiresInMins: 30, // optional, defaults to 60
      }),
    })
      .then((res) => res.json())
      .then((res) => {
        localStorage.setItem("userid", res.id);
        navigate("/dashboard/accountpage");
      });
  };

  return (
    <HomeLayout>
      <div>
        <section>
          <div className="login">
            <div className="form">
              <div className="logo">Login</div>
              <br />
              <br />
              <form onSubmit={handleSubmit}>
                <input
                  type="text"
                  placeholder="Enter your email"
                  className="form-control"
                  value={username}
                  onChange={(e) => setusername(e.target.value)}
                />
                <br />
                <br />
                <input
                  type="password"
                  placeholder="Enter your password"
                  className="form-control"
                  value={password}
                  onChange={(e) => setpassword(e.target.value)}
                />
                <br />
                <br />
                <div className="forgot">
                  <input type="checkbox" defaultValue="remember me" />
                  <label htmlFor="remember me">Rememeber me</label>
                  <p>Forgot password?</p>
                </div>
                <br />

                <div class="d-grid gap-2">
                  <button
                    class="btn btn-primary"
                    type="button"
                    onClick={handleSubmit}
                  >
                    Login
                  </button>
                </div>
                <p>Don't have an account? Register</p>
              </form>
            </div>
          </div>
        </section>
      </div>
    </HomeLayout>
  );
};

export default Profile;
