import React from "react"; //Use bg.ibelick for background
import { useRef, useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { v4 as uuidv4 } from 'uuid';




const Manager = () => {
  const [form, setform] = useState({ site: "", username: "", password: "" });
  const ref = useRef();
  const passwordRef = useRef();
  const [passwordArray, setpasswordArray] = useState([]);

  const getPasswords = async () => {
    let req = await fetch("http://localhost:3000/")
    let passwords = await req.json()
    setpasswordArray(passwords);
  };

  useEffect(() => {
    getPasswords()
  }, []);

  const copytext = (text) => {
    toast("Copied to clipboard!", {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
    });
    navigator.clipboard.writeText(text);
  };

  const showPassword = () => {
    passwordRef.current.type = "text";
    if (ref.current.src.includes("/eye.png")) {
      ref.current.src ="/hide.png";
      passwordRef.current.type = "password";
    } else {
      ref.current.src = "/hide.png";
      passwordRef.current.type = "text";
    }
  };

  const savePassword = async () => {
    if (
      form.site.length > 3 &&
      form.username.length > 3 &&
      form.password.length > 3
    ) {
      //If any such id alreeady exist we have to delete it we are doing this  because wh we were editing a particular entry after saving th old and new edited entry both were getting saved
      // let res =
      await fetch("http://localhost:3000/", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: form.id }),
      });

      setpasswordArray([...passwordArray, { ...form, id: uuidv4() }]);

      // let res =
      await fetch("http://localhost:3000/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, id: uuidv4() }),
      });
      // localStorage.setItem("passwords", JSON.stringify([...passwordArray, {...form, id: uuidv4()}]));
      // console.log([...passwordArray, form]);
      setform({ site: "", username: "", password: "" }); //Once save password is clicked all the inputs will get cleared
      toast("Password saved", {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      });
    } else {
      toast("Error: Password not saved");
    }
  };

  const deletePassword = async (id) => {
    let c = confirm("Do you really want to delete this password");
    console.log("Deleting passwor with id", id);
    if (c) {
      setpasswordArray(passwordArray.filter((item) => item.id !== id));
      await fetch("http://localhost:3000/", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      // localStorage.setItem("passwords", JSON.stringify(passwordArray.filter(item => item.id!==id)));
      toast("Password deleted!", {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      });
    }
  };

  const editPassword = (id) => {
    console.log("Editing passwor with id", id);
    setform({ ...passwordArray.filter((i) => i.id === id)[0], id: id });
    setpasswordArray(passwordArray.filter((item) => item.id !== id)); //This is addded because once we were clicking edit once edite our code was making a new column in the table which was not* required we have to just edit that particular column so it deletes the previous column
  };

  const handleChange = (e) => {
    setform({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition="Bounce"
      />
      <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:6rem_4rem]">
        <div className="absolute bottom-0 left-0 right-0 top-0 bg-[radial-gradient(circle_500px_at_50%_200px,#C9EBFF,transparent)]"></div>
      </div>
      <div className="mycontainer">
        <h1 className="text-4xl font-bold text-center">
          <span className="text-green-700"> &lt; </span>
          <span> Pass </span>
          <span className="text-green-700">OP / &gt; </span>
        </h1>
        <p className="text-green-900 text-lg text-center">
          Your own Password manager
        </p>

        <div className="text-black flex flex-col p-4 gap-6 items-center">
          <input
            value={form.site}
            onChange={handleChange}
            placeholder="Enter website URL"
            className="rounded-full border border-green-800 w-full px-4 py-1"
            type="text"
            name="site"
            id="site"
          />
          <div className="flex w-full gap-7">
            <input
              value={form.username}
              onChange={handleChange}
              placeholder="Entr Username"
              className="rounded-full border border-green-800 w-full px-4 py-1"
              type="text"
              name="username"
              id="username"
            />
            <div className="relative">
              <input
                ref={passwordRef}
                value={form.password}
                onChange={handleChange}
                placeholder="Enter Password"
                className="rounded-full border border-green-800 w-full px-4 py-1"
                type="password"
                name="password"
                id="password"
              />
              <span
                className="absolute top-[1px] right-[4px] cursor-pointer "
                onClick={showPassword}
              >
                <img
                  ref={ref}
                  className="p-2"
                  width={35}
                  src="/eye.png"
                  alt="eye"
                />
              </span>
            </div>
          </div>
          <button
            onClick={savePassword}
            className="flex text-black hover:bg-green-600 justify-center items-center bg-green-500 rounded-full px-8 py-1 w-fit gap-2 border border-green-800 border-2 "
          >
            <lord-icon
              src="https://cdn.lordicon.com/efxgwrkc.json"
              trigger="hover"
            ></lord-icon>
            Save Password
          </button>
        </div>

        <div className="passwords">
          <h2 className="font-bold text-2xl py-4">Your Passwords</h2>
          {passwordArray.length === 0 && <div>No passwords to show </div>}
          {passwordArray.length != 0 && (
            <table className="table-auto w-full overflow-hidden rounded-md mb-10">
              <thead className="bg-green-800 text-white">
                <tr>
                  <th className="py-2">Site</th>
                  <th className="py-2">Username</th>
                  <th className="py-2">Password</th>
                  <th className="py-2">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-green-200">
                {passwordArray.map((item, index) => {
                  return (
                    <tr key={index}>
                      <td className="py-2 border border-white text-center">
                        <div className=" flex items-center justify-center">
                          <a href={item.site} target="_blank">
                            {item.site}
                          </a>
                          <div
                            className="size-7 cursor-pointer"
                            onClick={() => {
                              copytext(item.site);
                            }}
                          >
                            <img src="/copy.png" alt="copy" />
                          </div>
                        </div>
                      </td>

                      <td className="py-2 border border-white text-center">
                        <div className=" flex items-center justify-center">
                          {item.username}
                          <img
                            className="size-7 cursor-pointer"
                            onClick={() => {
                              copytext(item.username);
                            }}
                            src="/copy.png"
                            alt="copy"
                          />
                        </div>
                      </td>

                      <td className="py-2 border border-white text-center ">
                        <div className=" flex items-center justify-center">
                          <span> {"*".repeat(item.password.length)} </span>
                          <img
                            className="size-7 cursor-pointer"
                            onClick={() => {
                              copytext(item.password);
                            }}
                            src="/copy.png"
                            alt="copy"
                          />
                        </div>
                      </td>

                      <td className="py-2 border border-white text-center flex items-center justify-center gap-5">
                        <span
                          className="cursor-pointer"
                          onClick={() => {
                            deletePassword(item.id);
                          }}
                        >
                          <lord-icon
                            src="https://cdn.lordicon.com/xyfswyxf.json"
                            trigger="hover"
                            style={{ width: "25px", height: "25px" }}
                          ></lord-icon>
                        </span>

                        <span
                          className="cursor-pointer w-6 "
                          onClick={() => {
                            editPassword(item.id);
                          }}
                        >
                          <img src="edit.png" alt="edit" />
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </>
  );
};

export default Manager;
