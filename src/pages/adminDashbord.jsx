import React, { useState } from 'react';
import { Users, Settings, Lock, Plus, Search, Filter, MoreVertical, ChevronDown, LogOut, Menu, X, Edit2, Trash2, Eye, EyeOff } from 'lucide-react';
import { useEffect } from 'react';
import { useNavigate } from "react-router"; 
import InputForm from '../components/inputForm';

import axios from 'axios';
export default function AdminDashboard() {


  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('employees');
  const [showModal, setShowModal] = useState(false);
  const [typeShowModal, setTypeShowModal] = useState();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRole, setSelectedRole] = useState('all');
  const [editingEmployee, setEditingEmployee] = useState(null);
  


  let navigate = useNavigate();
  const [employees, setEmployees] = useState([ ]);

  const [roles, setRoles] = useState([  ]);

  const [permissions, setPermissions] = useState([  ]);

  const filteredEmployees = employees.filter(emp => {
    const matchesSearch = emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         emp.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = selectedRole === 'all' || emp.role === selectedRole;
    return matchesSearch && matchesRole;
  });

  const handleAddEmployee = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newEmployee = {
      id: employees.length + 1,
      name: formData.get('name'),
      email: formData.get('email'),
      role: formData.get('role'),
      createdAt: new Date().toISOString().split('T')[0],
    };
    setEmployees([...employees, newEmployee]);
    setShowModal(false);
    e.target.reset();
  };

  const handleDeleteEmployee = (id) => {
    // setEmployees(employees.filter(emp => emp.id !== id));
  };

  const stats = [
    { label: 'Total Employees', value: employees.length, icon: Users, color: 'from-blue-600 to-blue-400' },
    { label: 'Active Roles', value: roles.length, icon: Settings, color: 'from-emerald-600 to-emerald-400' },
    { label: 'Permissions', value: permissions.length, icon: Lock, color: 'from-amber-600 to-amber-400' },
  ];



  const handleUpdateEmployee = async (editId)=>{
    
      const updatedEmployees = employees.map((emp) =>
      emp.id === editId ? { ...emp, name: inputValue } : emp
    );


  }


  const handleLogout = async ()=>{  

    try {
      await localStorage.removeItem('token');
      navigate("/login")
    } catch (error) {
      console.log(error)
    }


  }

  

useEffect(() => {
  const fetchEmployees = async () => {
    try {
      const token = localStorage.getItem("token");

      const resEmployes = await axios.get("http://localhost:5000/api/employe", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      
      const resPermission = await axios.get("http://localhost:5000/api/permission", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
    
       const resRoles = await axios.get("http://localhost:5000/api/roles", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
    

      console.log(resPermission.data)
    
      setEmployees(resEmployes.data)
    

      
      setRoles(resRoles.data.data)
     

      setPermissions(resPermission.data)
    } catch (err) {
      console.error(err);
    }
  };

  fetchEmployees();
}, []);


  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-slate-100">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 h-16 bg-slate-950 border-b border-slate-700 flex items-center justify-between px-6 z-50 shadow-lg">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-slate-800 rounded-lg transition-colors"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center font-bold">
             AD
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-blue-200 bg-clip-text text-transparent">
              Admin Dashboard
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-slate-800 rounded-lg transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
          </button>
          <button className="flex items-center gap-2 px-3 py-2 hover:bg-slate-800 rounded-lg transition-colors">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full"></div>
            <ChevronDown size={16} />
          </button>
          <button  onClick={handleLogout} className="p-2 cursor-pointer hover:bg-red-900/20 hover:text-red-400 rounded-lg transition-colors" title="Logout">
            <LogOut size={20} />
          </button>
        </div>
      </header>

      {/* Sidebar */}
      <aside className={`fixed left-0 top-16 h-[calc(100vh-64px)] w-64 bg-slate-950 border-r border-slate-700 transition-transform duration-300 overflow-y-auto z-40 ${!sidebarOpen && '-translate-x-full'}`}>
        <nav className="p-6 space-y-2">
          {[
            { id: 'employees', label: 'Employees', icon: Users },
            { id: 'roles', label: 'Roles', icon: Settings },
            { id: 'permissions', label: 'Permissions', icon: Lock },
          ].map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
                  activeTab === item.id
                    ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg shadow-blue-500/20'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                }`}
              >
                <Icon size={20} />
                {item.label}
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <main className={`pt-20 transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-0'}`}>
        <div className="p-8">
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div key={idx} className={`bg-gradient-to-br ${stat.color} p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow`}>
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <p className="text-white/80 text-sm font-medium">{stat.label}</p>
                      <p className="text-4xl font-bold text-white mt-1">{stat.value}</p>
                    </div>
                    <Icon className="w-12 h-12 text-white/30" />
                  </div>
                  <div className="h-1 bg-white/20 rounded-full overflow-hidden">
                    <div className="h-full bg-white/40 rounded-full w-3/4"></div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Employees Tab */}
          {activeTab === 'employees' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
                <h2 className="text-3xl font-bold">Employees</h2>
                <button
                  onClick={() => {
                   setTypeShowModal("employee")
                  setShowModal(true)
                  }}
                  className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-500 px-6 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/30 transition-all"
                >
                  <Plus size={20} />
                  Add Employee
                </button>
              </div>

              <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-2xl p-6">
                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                  <div className="flex-1 relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                    <input
                      type="text"
                      placeholder="Search employees..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-12 pr-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <select
                    value={selectedRole}
                    onChange={(e) => setSelectedRole(e.target.value)}
                    className="px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="all">All Roles</option>
                    {roles.map(role => (
                      <option key={role.id} value={role.name}>{role.name}</option>
                    ))}
                  </select>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-slate-700">
                        <th className="text-left py-4 px-4 font-semibold text-slate-300">Name</th>
                        <th className="text-left py-4 px-4 font-semibold text-slate-300">Email</th>
                        <th className="text-left py-4 px-4 font-semibold text-slate-300">Role</th>

                        <th className="text-center py-4 px-4 font-semibold text-slate-300">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredEmployees.map(employee => (
                        <tr key={employee.id} className="border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors">
                          <td className="py-4 px-4 font-medium">{employee.name}</td>
                          <td className="py-4 px-4 text-slate-400">{employee.email}</td>
                          <td className="py-4 px-4">
                            <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-xs font-semibold">
                              {employee.role.name}
                            </span>
                          </td>
                          
                          <td className="py-4 px-4">
                            <div className="flex justify-center gap-2">
                              <button 
                              onClick={() => handleUpdateEmployee(employee.id)}
                              className="p-2 hover:bg-blue-500/20 rounded transition-colors" title="Edit">
                                <Edit2   size={16} className="text-blue-400" />
                              </button>
                              <button
                                onClick={() => handleDeleteEmployee(employee.id)}
                                className="p-2 hover:bg-red-500/20 rounded transition-colors" title="Delete"
                              >
                                <Trash2 size={16} className="text-red-400" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Roles Tab */}
          {activeTab === 'roles' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-3xl font-bold">Roles Management</h2>
                <button
                onClick={()=>{
                  setTypeShowModal("role")
                  setShowModal(true)
                }}
                 className="flex items-center gap-2 bg-gradient-to-r from-emerald-600 to-emerald-500 px-6 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-emerald-500/30 transition-all">
                  <Plus size={20} />
                  Add Role
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {roles.map(role => (
                  <div key={role.id} className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-2xl p-6 hover:border-slate-600 transition-all">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-xl font-bold">{role.name}</h3>
                        <p className="text-slate-400 text-sm mt-1">{role.description}</p>
                      </div>
                      <button className="p-2 hover:bg-slate-700 rounded-lg transition-colors">
                        <MoreVertical size={18} />
                      </button>
                    </div>

                    <div className="space-y-3 pt-4 border-t border-slate-700">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">Employees:</span>
                     
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">Permissions:</span>
                        {/* <span className="font-semibold text-emerald-400">{role.permissions}</span> */}
                      </div>
                    </div>

                    <button className="w-full mt-4 px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg font-medium transition-colors text-sm">
                      View Permissions
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Permissions Tab */}
          {activeTab === 'permissions' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-3xl font-bold">Permissions</h2>
                <button 
                onClick={()=>{
                  setTypeShowModal("permission")
                  setShowModal(true)
                }}
                className="flex items-center gap-2 bg-gradient-to-r from-amber-600 to-amber-500 px-6 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-amber-500/30 transition-all">
                  <Plus size={20} />
                  Add Permission
                </button>
              </div>

              <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-2xl p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {permissions.map(perm => (
                    <div key={perm.id} className="flex items-center justify-between p-4 bg-slate-700/30 rounded-lg hover:bg-slate-700/50 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
                        <span className="font-medium text-slate-200">{perm.name}</span>
                      </div>
                      <button className="p-2 hover:bg-slate-600 rounded transition-colors">
                        <MoreVertical size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Add Employee Modal */}
      {showModal && (
       <InputForm setShowModal={setShowModal} type={typeShowModal}  roles={roles?roles:[]} permissions={permissions?permissions:[]} />
      )}
    </div>
  );
}