import React, { useContext, useState, useEffect } from 'react'
import { AuthContext } from '../../context/AuthProvider'
import { toast } from 'react-toastify'
import { Users, Plus, Layers, Target, Pencil, X, UserPlus } from 'lucide-react'

const Teams = () => {
    const { userData, setUserData, teams, setTeams } = useContext(AuthContext)
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [isEditing, setIsEditing] = useState(false)
    const [currentTeamId, setCurrentTeamId] = useState(null)
    const [originalTeamName, setOriginalTeamName] = useState('')

    const [teamName, setTeamName] = useState('')
    const [teamDescription, setTeamDescription] = useState('')

    // Member Management State
    const [currentMemberIds, setCurrentMemberIds] = useState([])
    const [selectedEmployeeToAdd, setSelectedEmployeeToAdd] = useState('')

    // Reset form when modal closes
    const closeModal = () => {
        setIsModalOpen(false)
        setIsEditing(false)
        setTeamName('')
        setTeamDescription('')
        setCurrentTeamId(null)
        setOriginalTeamName('')
        setCurrentMemberIds([])
        setSelectedEmployeeToAdd('')
    }

    const openCreateModal = () => {
        setIsEditing(false)
        setTeamName('')
        setTeamDescription('')
        setCurrentMemberIds([])
        setIsModalOpen(true)
    }

    const openEditModal = (team) => {
        setIsEditing(true)
        setCurrentTeamId(team.id)
        setTeamName(team.name)
        setOriginalTeamName(team.name)
        setTeamDescription(team.description)

        // Populate current members
        const members = userData.filter(e =>
            e.team && e.team.trim().toLowerCase() === team.name.trim().toLowerCase()
        )
        setCurrentMemberIds(members.map(m => m.id))

        setIsModalOpen(true)
    }

    const handleAddMember = () => {
        if (!selectedEmployeeToAdd) return
        const toAdd = parseInt(selectedEmployeeToAdd)
        if (!currentMemberIds.includes(toAdd)) {
            setCurrentMemberIds([...currentMemberIds, toAdd])
        }
        setSelectedEmployeeToAdd('')
    }

    const handleRemoveMember = (id) => {
        setCurrentMemberIds(currentMemberIds.filter(memberId => memberId !== id))
    }

    const handleSaveTeam = (e) => {
        e.preventDefault()
        if (!teamName) {
            toast.warn("Team Name is required!")
            return
        }

        if (isEditing) {
            // 1. Update Team Metadata
            const updatedTeams = teams.map(t =>
                t.id === currentTeamId ? { ...t, name: teamName, description: teamDescription } : t
            )
            setTeams(updatedTeams)

            // 2. Update Employee Assignments
            const updatedEmployees = userData.map(emp => {
                const isNowInTeam = currentMemberIds.includes(emp.id)
                // Check if they were previously in this team (by name comparison)
                // OR if they were simply in the list of people we started with.
                // Actually, the safest logic is:
                // If ID is in currentMemberIds -> Set Team to this TeamName.
                // If ID was in the keys we started with (meaning they were in the team), but NOT in currentMemberIds -> Set Team to empty.
                // But simplified: 
                // We iterate all users.
                // If isInTeam -> set Team.
                // If NOT isInTeam AND their current team matches the Original Name -> Clear Team.

                const wasInTeam = emp.team && emp.team.trim().toLowerCase() === originalTeamName.trim().toLowerCase()

                if (isNowInTeam) {
                    // Assign to this team (applies new name if changed)
                    return { ...emp, team: teamName }
                } else if (wasInTeam) {
                    // Was in team, but removed -> unassign
                    return { ...emp, team: '' }
                }
                return emp
            })

            setUserData(updatedEmployees)
            toast.success("Team & Members Updated Successfully! ✅")

        } else {
            // Create new team
            const newTeam = {
                id: new Date().getTime(),
                name: teamName,
                description: teamDescription
            }
            const updatedTeams = [...teams, newTeam]
            setTeams(updatedTeams)

            toast.success("Team Created Successfully! 🚀")
        }

        closeModal()
    }

    // Helper to get members count and avatars
    const getTeamStats = (teamName) => {
        if (!userData) return { members: [], totalTasks: 0 }

        const members = userData.filter(e =>
            e.team && e.team.trim().toLowerCase() === teamName.trim().toLowerCase()
        )
        const totalTasks = members.reduce((acc, curr) => acc + (curr.tasks ? curr.tasks.length : 0), 0)
        return { members, totalTasks }
    }

    // Get list of employees for the dropdown (exclude already selected)
    const availableEmployees = userData ? userData.filter(e => !currentMemberIds.includes(e.id)) : []
    const selectedMembersObjects = userData ? userData.filter(e => currentMemberIds.includes(e.id)) : []

    return (
        <div className='p-8 bg-[#1c1c1c] min-h-screen text-white'>
            <div className='max-w-7xl mx-auto'>
                {/* Header */}
                <div className='flex justify-between items-center mb-8'>
                    <div>
                        <h1 className='text-3xl font-bold bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent'>
                            Team Management
                        </h1>
                        <p className='text-gray-400 mt-1'>Organize your departments and groups</p>
                    </div>
                    <button
                        onClick={openCreateModal}
                        className='bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg shadow-lg flex items-center gap-2 transition-all hover:scale-105'
                    >
                        <Plus size={20} />
                        Create Team
                    </button>
                </div>

                {/* Teams Grid */}
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                    {teams && teams.map((team) => {
                        const { members, totalTasks } = getTeamStats(team.name)

                        return (
                            <div key={team.id} className='bg-[#2c2c2c] rounded-xl border border-gray-700 p-6 hover:border-blue-500/50 transition-all hover:-translate-y-1 shadow-lg relative group'>

                                {/* Edit Button */}
                                <button
                                    onClick={() => openEditModal(team)}
                                    className='absolute top-4 right-4 p-2 bg-gray-700 hover:bg-blue-600 rounded-full text-gray-300 hover:text-white transition-opacity opacity-0 group-hover:opacity-100 shadow-md'
                                    title="Edit Team"
                                >
                                    <Pencil size={16} />
                                </button>

                                <div className='flex justify-between items-start mb-4'>
                                    <div className='p-3 bg-blue-500/10 rounded-lg text-blue-400 border border-blue-500/20'>
                                        <Layers size={24} />
                                    </div>
                                    <span className='text-xs font-bold px-2 py-1 bg-gray-700 rounded-full text-gray-300'>
                                        {members.length} Members
                                    </span>
                                </div>

                                <h3 className='text-xl font-bold text-white mb-2'>{team.name}</h3>
                                <p className='text-sm text-gray-400 mb-6 h-10 line-clamp-2'>{team.description || "No description provided."}</p>

                                <div className='border-t border-gray-700 pt-4 flex justify-between items-center'>
                                    <div className='flex -space-x-2 overflow-hidden'>
                                        {members.slice(0, 4).map((m, idx) => (
                                            <div key={idx} className='w-8 h-8 rounded-full bg-emerald-600 border-2 border-[#2c2c2c] flex items-center justify-center text-xs font-bold text-white' title={m.firstName}>
                                                {m.firstName.charAt(0)}
                                            </div>
                                        ))}
                                        {members.length > 4 && (
                                            <div className='w-8 h-8 rounded-full bg-gray-600 border-2 border-[#2c2c2c] flex items-center justify-center text-xs font-bold text-white'>
                                                +{members.length - 4}
                                            </div>
                                        )}
                                        {members.length === 0 && <span className='text-xs text-gray-500 italic'>No members</span>}
                                    </div>

                                    <div className='flex items-center gap-1 text-sm font-medium text-emerald-400'>
                                        <Target size={16} />
                                        {totalTasks} Tasks
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>

            {/* Create/Edit Team Modal */}
            {isModalOpen && (
                <div className='fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn'>
                    <div className='bg-[#1c1c1c] w-full max-w-lg rounded-xl border border-gray-700 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col'>
                        <div className='p-6 border-b border-gray-700 flex justify-between items-center'>
                            <h2 className='text-xl font-bold text-white'>
                                {isEditing ? 'Edit Team & Members' : 'Create New Team'}
                            </h2>
                            <button onClick={closeModal} className='text-gray-400 hover:text-white'>✕</button>
                        </div>

                        <div className='p-6 space-y-6 overflow-y-auto custom-scrollbar'>
                            {/* Team Metadata */}
                            <div className='space-y-4'>
                                <div>
                                    <label className='block text-sm font-medium text-gray-400 mb-1'>Team Name</label>
                                    <input
                                        type="text"
                                        value={teamName}
                                        onChange={(e) => setTeamName(e.target.value)}
                                        className='w-full bg-[#2c2c2c] border border-gray-600 rounded-lg py-2.5 px-4 text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all'
                                        placeholder="e.g. Design"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className='block text-sm font-medium text-gray-400 mb-1'>Description</label>
                                    <textarea
                                        value={teamDescription}
                                        onChange={(e) => setTeamDescription(e.target.value)}
                                        className='w-full bg-[#2c2c2c] border border-gray-600 rounded-lg py-2.5 px-4 text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none h-20'
                                        placeholder="What does this team do?"
                                    />
                                </div>
                            </div>

                            {/* Member Management (Only in Edit Mode) */}
                            {isEditing && (
                                <div className='border-t border-gray-700 pt-6 space-y-4'>
                                    <h3 className='text-lg font-bold text-white flex items-center gap-2'>
                                        <Users size={18} /> Manage Members
                                    </h3>

                                    {/* Add Member Dropdown */}
                                    <div className='flex gap-2'>
                                        <div className='relative flex-grow'>
                                            <select
                                                value={selectedEmployeeToAdd}
                                                onChange={(e) => setSelectedEmployeeToAdd(e.target.value)}
                                                className='w-full bg-[#2c2c2c] border border-gray-600 rounded-lg py-2 pl-3 pr-8 text-white focus:ring-2 focus:ring-emerald-500 outline-none appearance-none cursor-pointer'
                                            >
                                                <option value="">Select employee to add...</option>
                                                {availableEmployees.map(emp => (
                                                    <option key={emp.id} value={emp.id}>
                                                        {emp.firstName} {emp.team ? `(Current: ${emp.team})` : '(Unassigned)'}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={handleAddMember}
                                            disabled={!selectedEmployeeToAdd}
                                            className='bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white rounded-lg px-4 flex items-center justify-center transition-colors'
                                        >
                                            <UserPlus size={18} />
                                        </button>
                                    </div>

                                    {/* Members List */}
                                    <div className='bg-[#222] rounded-lg border border-gray-700 max-h-40 overflow-y-auto'>
                                        {selectedMembersObjects.length > 0 ? (
                                            <ul className='divide-y divide-gray-700'>
                                                {selectedMembersObjects.map(member => (
                                                    <li key={member.id} className='flex justify-between items-center p-3 hover:bg-[#2a2a2a]'>
                                                        <div className='flex items-center gap-3'>
                                                            <div className='w-8 h-8 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center text-xs font-bold'>
                                                                {member.firstName.charAt(0)}
                                                            </div>
                                                            <div>
                                                                <p className='text-sm font-medium text-white'>{member.firstName}</p>
                                                                <p className='text-xs text-gray-500'>{member.email}</p>
                                                            </div>
                                                        </div>
                                                        <button
                                                            onClick={() => handleRemoveMember(member.id)}
                                                            className='text-gray-500 hover:text-red-500 transition-colors p-1 rounded-full hover:bg-red-500/10'
                                                            title="Remove from team"
                                                        >
                                                            <X size={16} />
                                                        </button>
                                                    </li>
                                                ))}
                                            </ul>
                                        ) : (
                                            <p className='text-gray-500 text-sm p-4 text-center italic'>No members in this team yet.</p>
                                        )}
                                    </div>
                                </div>
                            )}

                        </div>

                        <div className='p-6 border-t border-gray-700 mt-auto'>
                            <button
                                onClick={handleSaveTeam}
                                className='w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg shadow-lg transition-all hover:shadow-blue-500/25'
                            >
                                {isEditing ? 'Save Changes' : 'Create Team'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Teams
