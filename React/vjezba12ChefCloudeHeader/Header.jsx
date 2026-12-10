import React from "react"
import chefCloudeLogo from "./images/chef-claude-icon.png"

export default function Header(){
    return (
        <header>
            <img src={chefCloudeLogo}/>
            <h1>Chef Claude</h1>
        </header>
    )
}