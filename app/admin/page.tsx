"use client";
import { useState } from "react";
import Login from "./admin_components/login";
import Panel from "./admin_components/panel";

const AdminPage = () => {

    const [isLogedIn, logIn] = useState(false);

    return (
        <>
            {!isLogedIn ? (
                <Login logIn={logIn} />
            ) : (
                <Panel onLogout={() => logIn(false)} />
            )}
        </>
    );
}

export default AdminPage;
