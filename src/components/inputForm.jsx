import { useState } from "react";
function InputForm({ setShowModal, type,permissions,roles }) {
  const [showPassword, setShowPassword] = useState(false);

  const handleActions = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);

    if (type === "employee") {
      console.log("Create Employee", data);
      // POST /api/employees
    }

    if (type === "role") {
      console.log("Create Role", data);
      // POST /api/roles
    }

    if (type === "permission") {
      console.log("Create Permission", data);
      // POST /api/permissions
    }

    setShowModal(false);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-slate-800 rounded-xl w-full max-w-md">
        <div className="p-6 border-b border-slate-700 flex justify-between">
          <h3 className="text-xl font-bold capitalize">
            Add {type}
          </h3>
          <button onClick={() => setShowModal(false)}>✕</button>
        </div>

        <form onSubmit={handleActions} className="p-6 space-y-4">

          {/* EMPLOYEE FIELDS */}
          {type === "employee" && (
            <>
   <label className="block text-sm font-medium mb-2">Full Name</label> 
   <input type="text" name="name" required className="w-full px-4 py-2 bg-slate-700/50 border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="John Doe" />
    <label className="block text-sm font-medium mb-2">Email</label> 
    <input type="email" name="email" required className="w-full px-4 py-2 bg-slate-700/50 border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="john@company.com" />
    <label className="block text-sm font-medium mb-2">Role</label>
     <select name="role" required className="w-full px-4 py-2 bg-slate-700/50 border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" >
      <option value="">Select a role</option> {roles.map(role => ( <option key={role.id} value={role.name}>{role.name}</option> ))} </select> 
       <label className="block text-sm font-medium mb-2">Password</label> 
       <input type={showPassword ? 'text' : 'password'} className="w-full px-4 py-2 bg-slate-700/50 border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 pr-10" placeholder="••••••••" />
     </>
          )}

   {/* ROLE FIELDS */}
         { type === "role" && (
<>
  {/* Role Name */}
  <div className="space-y-1">
    <label className="block text-sm font-medium text-slate-300">
      Role Name
    </label>
    <input
      name="name"
      placeholder="e.g. Admin, Manager"
      required
      className="w-full px-4 py-2 bg-slate-700/50 border border-slate-600
                 rounded-lg text-sm text-white
                 focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  </div>

  {/* Role Description */}
  <div className="space-y-1">
    <label className="block text-sm font-medium text-slate-300">
      Description
    </label>
    <textarea
      name="description"
      rows={3}
      placeholder="Describe what this role can do"
      className="w-full px-4 py-2 bg-slate-700/50 border border-slate-600
                 rounded-lg text-sm text-white resize-none
                 focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  </div>

  {/* Permissions */}
  <div className="space-y-2">
    <label className="block text-sm font-medium text-slate-300">
      Permissions
    </label>

    <div className="max-h-48 overflow-y-auto rounded-lg border border-slate-600
                    bg-slate-700/30 p-3 space-y-2">
      {permissions.map((permission) => (
        <label
          key={permission.id}
          className="flex items-center gap-3 text-sm text-slate-200
                     cursor-pointer hover:bg-slate-700/40 p-2 rounded"
        >
          <input
            type="checkbox"
            name="permissions"
            value={permission.id}
            className="h-4 w-4 accent-blue-500"
          />
          <span>{permission.name}</span>
        </label>
      ))}
    </div>

    <p className="text-xs text-slate-400">
      Select one or more permissions for this role
    </p>
  </div>
</>


)}

          {/* PERMISSION FIELDS */}
          {type === "permission" && (
            <>
               <label className="block text-sm font-medium text-slate-300">
      Permission 
    </label>
<input
  name="text"
  placeholder="Name of permission"
  required
  className="w-full px-4 py-2 bg-slate-700/50 border border-slate-600
             rounded-lg text-sm text-white
             placeholder:text-slate-400
             focus:outline-none focus:ring-2 focus:ring-blue-500"
/>
            </>
          )}

          <div className="flex gap-3 pt-4">
           <button
          type="button"
          onClick={() => setShowModal(false)}
          className="flex-1 px-4 py-2 rounded-lg border border-slate-600 text-slate-300  hover:bg-slate-700 hover:text-white transition-colors duration-200" >
                Cancel
                </button>
         <button
                type="submit"
                className="flex-1 px-4 py-2 rounded-lg bg-blue-600 text-white  hover:bg-blue-500 focus:ring-2 focus:ring-blue-400 focus:outline-none  transition-colors duration-200" >
                       Save
                     </button>

          </div>

        </form>
      </div>
    </div>
  );
}

export default InputForm;
