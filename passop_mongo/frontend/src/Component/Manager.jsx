import React, { useState, useEffect } from 'react'
import { ToastContainer, toast } from 'react-toastify';


import { v4 as uuidv4 } from 'uuid';

const Manager = () => {

    const [form, setForm] = useState({ site: "", username: "", password: "" })
    const [showPassword, setShowPassword] = useState(false)
    const [passArray, setPassArray] = useState([])

    // Fetch passwords
    const getPassword = async () => {
        let req = await fetch("http://localhost:3000/")
        let passwords = await req.json()
        setPassArray(passwords)
    }

    useEffect(() => {
        getPassword()
    }, [])

    // Toggle password visibility
    const show_hide = () => {
        setShowPassword(prev => !prev)
    }

    const savePassword = async () => {
        const newPassword = { ...form, id: uuidv4() }
        setPassArray([...passArray, newPassword])

        await fetch("http://localhost:3000/", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(newPassword)
        })

        setForm({ site: "", username: "", password: "" })

        toast.success('Password Saved', {
            position: "top-right",
            autoClose: 1000,
            theme: "light",
        })
    }

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const handleEdit = (id) => {
        const item = passArray.find(item => item.id === id)
        setForm(item)
        setPassArray(passArray.filter(item => item.id !== id))
    }

    const handleDelete = async (id) => {
        let c = confirm("Are you sure to delete this item?")
        if (c) {
            setPassArray(passArray.filter(item => item._id !== id))

            await fetch("http://localhost:3000/", {
                method: "DELETE",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ _id: id })
            })

            toast.success('Password Deleted', {
                position: "top-right",
                autoClose: 1000,
                theme: "light",
            })
        }
    }

    const copyText = (text) => {
        navigator.clipboard.writeText(text)
        toast('Copied to clipboard', {
            position: "top-right",
            autoClose: 1000,
            theme: "light",
        })
    }

    return (
        <>
            <ToastContainer />

            <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#00ff000a_1px,transparent_1px),linear-gradient(to_bottom,#00ff000a_1px,transparent_1px)] bg-[size:14px_24px]">
                <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-green-400 opacity-20 blur-[100px]"></div>
            </div>

            <div className="container md:mx-auto md:max-w-[80%] px-0">
                <h1 className='text-4xl font-bold text-center'>
                    <span className='text-green-500'>&lt;</span>
                    Pass<span className='text-green-500'>OP/&gt;</span>
                </h1>
                <p className='text-green-900 text-lg text-center'>Your own Password Manager</p>

                <div className="flex flex-col p-2 md:p-8 gap-3">
                    <input
                        name='site'
                        value={form.site}
                        onChange={handleChange}
                        placeholder='Website URL'
                        className='bg-white border border-green-600 rounded-full px-4 py-1'
                        type="text"
                    />

                    <div className="flex flex-col md:flex-row gap-3">
                        <input
                            name='username'
                            value={form.username}
                            onChange={handleChange}
                            placeholder='Username'
                            className='bg-white border border-green-600 rounded-full px-4 py-1 md:w-2/3'
                            type="text"
                        />

                        <div className="relative md:w-1/3">
                            <input
                                name='password'
                                value={form.password}
                                onChange={handleChange}
                                placeholder='Password'
                                className='bg-white border border-green-600 rounded-full px-4 py-1 w-full'
                                type={showPassword ? "text" : "password"}
                            />

                            <span onClick={show_hide} className='absolute right-2 top-1 cursor-pointer'>
                                <img
                                    src={showPassword ? "/seen.jpg" : "/eeee.jpg"}
                                    alt="toggle password"
                                    className=" p-1 w- h-7"
                                />
                            </span>
                        </div>
                    </div>

                    <div className='flex justify-center'>
                        <button
                            onClick={savePassword}
                            className='flex items-center bg-green-500 hover:bg-green-300 rounded-full px-4 py-2 gap-2 cursor-pointer'
                        >
                            <lord-icon
                                src="https://cdn.lordicon.com/efxgwrkc.json"
                                trigger="hover">
                            </lord-icon>
                            Add Password
                        </button>
                    </div>

                    <div className='flex flex-col gap-2'>
                        <h1 className='text-2xl font-bold'>Your Passwords</h1>

                        {passArray.length === 0 && <div>No passwords saved</div>}

                        {passArray.length !== 0 &&
                            <div className="overflow-x-auto">
                                <table className="min-w-full table-fixed rounded-md overflow-hidden">
                                    <thead className='bg-green-800 text-white'>
                                        <tr>
                                            <th className="border px-2 py-1 w-[35%]">Website</th>
                                            <th className="border px-2 py-1 w-[30%]">Username</th>
                                            <th className="border px-2 py-1 w-[20%]">Password</th>
                                            <th className="border px-2 py-1 w-[15%]">Actions</th>
                                        </tr>
                                    </thead>

                                    <tbody className='bg-green-100'>
                                        {passArray.map((item, idx) => (
                                            <tr key={idx}>
                                                <td className="border px-2 py-1 break-all">
                                                    <div className="flex justify-between">
                                                        <a href={item.site} target="_blank" rel="noreferrer">{item.site}</a>
                                                        <lord-icon onClick={() => copyText(item.site)}
                                                            src="https://cdn.lordicon.com/iykgtsbt.json"
                                                            trigger="hover"
                                                            style={{ width: 25, height: 25, cursor: "pointer" }} />
                                                    </div>
                                                </td>

                                                <td className="border px-2 py-1">
                                                    <div className="flex justify-between">
                                                        <span>{item.username}</span>
                                                        <lord-icon onClick={() => copyText(item.username)}
                                                            src="https://cdn.lordicon.com/iykgtsbt.json"
                                                            trigger="hover"
                                                            style={{ width: 25, height: 25, cursor: "pointer" }} />
                                                    </div>
                                                </td>

                                                <td className="border px-2 py-1">
                                                    <div className="flex justify-between">
                                                        <span>{item.password}</span>
                                                        <lord-icon onClick={() => copyText(item.password)}
                                                            src="https://cdn.lordicon.com/iykgtsbt.json"
                                                            trigger="hover"
                                                            style={{ width: 25, height: 25, cursor: "pointer" }} />
                                                    </div>
                                                </td>

                                                <td className="border px-2 py-1">
                                                    <div className="flex justify-evenly">
                                                        <lord-icon onClick={() => handleEdit(item.id)}
                                                            src="https://cdn.lordicon.com/gwlusjdu.json"
                                                            trigger="hover"
                                                            style={{ width: 25, height: 25, cursor: "pointer" }} />
                                                        <lord-icon onClick={() => handleDelete(item._id)}
                                                            src="https://cdn.lordicon.com/skkahier.json"
                                                            trigger="hover"
                                                            style={{ width: 25, height: 25, cursor: "pointer" }} />
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        }
                    </div>
                </div>
            </div>
        </>
    )
}

export default Manager
