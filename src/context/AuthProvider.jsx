import React, { createContext, useEffect, useState } from 'react'
import { getLocalStorage, setLocalStorage } from '../utils/localStorage'

export const AuthContext = createContext()

const AuthProvider = ({ children }) => {
    const [userData, setUserData] = useState(null)
    const [teams, setTeams] = useState(null)

    useEffect(() => {
        // Initialize localStorage if empty
        if (!localStorage.getItem('employees') || !localStorage.getItem('teams')) {
            setLocalStorage()
        }

        const { employees, teams } = getLocalStorage()

        // Auto-migrate old email to new email if found in localStorage
        if (employees) {
            const updatedEmployees = employees.map(emp => {
                if (emp.email === 'e@e.com') {
                    return { ...emp, email: 'employee1@example.com' }
                }
                return emp
            })

            // Should also sync back to localStorage if changed
            if (JSON.stringify(employees) !== JSON.stringify(updatedEmployees)) {
                localStorage.setItem('employees', JSON.stringify(updatedEmployees))
                setUserData(updatedEmployees)
            } else {
                setUserData(employees)
            }
        } else {
            setUserData(employees)
        }

        setTeams(teams)
    }, [])

    const updateEmployees = (newEmployees) => {
        setUserData(newEmployees)
        localStorage.setItem('employees', JSON.stringify(newEmployees))
    }

    const updateTeams = (newTeams) => {
        setTeams(newTeams)
        localStorage.setItem('teams', JSON.stringify(newTeams))
    }

    return (
        <div>
            <AuthContext.Provider value={{
                userData,
                setUserData: updateEmployees,
                teams,
                setTeams: updateTeams
            }}>
                {children}
            </AuthContext.Provider>
        </div>
    )
}

export default AuthProvider