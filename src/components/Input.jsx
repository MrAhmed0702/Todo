import { useState } from 'react';

const Input = ({ addTodo }) => {
    const [value, setValue] = useState('');


    const changed = (e) => {
        let newValue = e.target.value;
        setValue(newValue);
    }

    function handleAdd() {
        if (value.trim()) {
            const newTodo = { id: Date.now(), task: value, completed: false };
            addTodo(newTodo);
            setValue('');
        }
    }

    return (
        <>
            <div className='mb-5'>
                <input
                    className='border border-gray-300 rounded px-4 py-2 mr-2'
                    type='text'
                    placeholder='Add a new task...'
                    value={value}
                    onChange={changed} />

                <button
                    className='bg-blue-500 text-white px-6 py-2 rounded'
                    onClick={handleAdd}
                >
                    Add
                </button>
            </div>
        </>
    )
}

export default Input
