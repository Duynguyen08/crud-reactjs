interface InputProps {
    label: string;
    name: string;
    value: string | number;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    required: boolean;
    type: 'text' | 'number' | 'email' | 'password' | 'date' | 'select';

}

export default function Input({ label, name, value, onChange, required, type }: InputProps) {
    return (
        <div  >
            <label className="block text-sm font-medium text-gray-700 mb-1">
                {label} <span className="text-red-500">*</span>
            </label>

            <input type={type} name={name} value={value} onChange={onChange} required={required} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
        </div>
    );
}