import React from 'react'

const FilterBar = ({setFilter}) => {
  return (
    <div className='w-1/3 mb-5 flex justify-between border-b border-gray-700 pb-2 font-bold text-lime-500'>
        <button onClick={() => setFilter('all')}>All</button>
        <button onClick={() => setFilter('active')}>Active</button>
        <button onClick={() => setFilter('completed')}>Completed</button>
    </div>
  )
}

export default FilterBar
