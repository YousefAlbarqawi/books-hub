import React, { useEffect } from 'react'
import { Navigate } from 'react-router-dom'

export default function LogOut(props) {
    useEffect(() => {
      props.handleOpenEvent("succesfuly logged out")
      window.location.reload()
    }) 
    return (
      <Navigate replace to="/api/logout"/>
    )
}
