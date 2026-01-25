interface InputProps {
  type: string;
  name: string;
  placeholder: string;
}

function Input({ name, placeholder, type }: InputProps) {
  return (
    
      <input
        className="focus:outline-none font-link text-sm border border-black px-2 py-4"
        type={type}
        name={name}
        placeholder={placeholder}
      />
   
  );
}

export default Input;
