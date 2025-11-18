import { useState, useMemo } from 'react';
import EmployeeForm from './components/EmployeeForm';
import EmployeeTable from './components/EmployeeTable';

// cho ra interfaces để tái sử dụng trong toàn bộ project
interface Employee {
  id: string;
  name: string;
  dateOfBirth: string;
  gender: string;
  email: string;
  address: string;
}

function App() {

  // use zustand to manage state
  // ko sử lý bằng state mà sử lý bẳng store zustand
  const [employees, setEmployees] = useState<Employee[]>([]);

  const [showForm, setShowForm] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [sortField, setSortField] = useState<'name' | 'address' | null>(null);
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

  const generateId = () => {
    return Date.now().toString();
  };

  const handleAdd = () => {
    setEditingEmployee(null);
    setShowForm(true);
  };

  const handleEdit = (employee: Employee) => {
    setEditingEmployee(employee);
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    setEmployees(employees.filter(emp => emp.id !== id));
  };

  const handleSubmit = (employee: Employee) => {
    if (editingEmployee) {
      setEmployees(employees.map(emp => emp.id === employee.id ? employee : emp));
    } else {
      const newEmployee = {
        ...employee,
        id: employee.id || generateId(),
      };
      setEmployees([...employees, newEmployee]);
    }
    setShowForm(false);
    setEditingEmployee(null);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingEmployee(null);
  };

  const handleSort = (field: 'name' | 'address', direction: 'asc' | 'desc') => {
    setSortField(field);
    setSortDirection(direction);
  };

  const sortedEmployees = useMemo(() => {
    if (!sortField) return employees;

    return [...employees].sort((a, b) => {
      const aValue = a[sortField].toLowerCase();
      const bValue = b[sortField].toLowerCase();

      if (sortDirection === 'asc') {
        return aValue.localeCompare(bValue);
      } else {
        return bValue.localeCompare(aValue);
      }
    });
  }, [employees, sortField, sortDirection]);
// move toàn bộ code ra pages
// quản lý page bằng react-router-dom
// quản lý form bằng react-hook-form
// quản lý validation bằng zod

// quản lý store bằng zustand
  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-gray-800">Employee Management</h1>
            <button
              onClick={handleAdd}
              className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors shadow-sm"
            >
              Add New Employee
            </button>
          </div>

          <EmployeeTable
            employees={sortedEmployees}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onSort={handleSort}
            sortField={sortField}
            sortDirection={sortDirection}
          />
        </div>
      </div>

      {showForm && (
        <EmployeeForm
          employee={editingEmployee}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
        />
      )}
    </div>
  );
}

export default App;
