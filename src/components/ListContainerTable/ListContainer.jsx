import React from 'react'

const ListContainer = () => {

    const refreshContainers = async () => {
        await fetch('http://localhost:2375/v1.52/containers/json').then(response => {
        const containers = response.json()
        console.log("Refreshing containers...", containers)
        })
    }
  return (
    <div className='flex flex-row'>
        <div className='flex flex-row m-3 p-3 justify-between items-center w-full border-2 border-gray-300 rounded-lg'>
        <h1 className="text-3xl font-bold capitalize text-amber-600">
            Container List 
        </h1>
        <span>
            <button onClick={refreshContainers}>🔄️</button>
        </span>
</div>
    </div>
  )
}

export default ListContainer;