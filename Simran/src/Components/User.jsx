import React, { useEffect, useState } from 'react'
import axios from 'axios'

export default function User() {

  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(10)
  const [value, setValue] = useState([])

  const fetchData = async () => {
    try {
      let Url = `https://api.freeapi.app/api/v1/public/randomusers?page=${page}&limit=${limit}`;
      const response = await axios.get(Url)
      setValue(response?.data?.data?.data)
    } catch (err) {
      console.log(err)
    }
  }

  useEffect(() => {
    fetchData()
  }, [page, limit])

  return (
    <div className='min-h-screen bg-gray-100'>

      {/* Header */}
      <div className='flex justify-between items-center px-10 py-6 bg-white shadow-md'>
        <h1 className='text-2xl font-bold text-gray-800'>Users List</h1>

        <select
          onChange={(e) => setLimit(e.target.value)}
          className='px-4 py-2 border rounded-lg shadow-sm'
        >
          {[10, 20, 30, 50, 100].map((v, i) => (
            <option key={i} value={v}>{v}</option>
          ))}
        </select>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-8">
        {value.map((v, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl p-5 shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1"
          >
            <img
              src={v?.picture?.large}
              className="w-32 h-32 rounded-full mx-auto object-cover border-4 border-blue-100 mb-4"
              alt="user"
            />

            <h2 className="text-lg font-semibold text-gray-800 text-center">
              {v?.name?.title} {v?.name?.first} {v?.name?.last}
            </h2>

            <p className="text-sm text-gray-500 mt-2 text-center break-all">
              {v?.email}
            </p>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center items-center gap-6 pb-10">

        <button
          onClick={() => setPage(page - 1)}
          disabled={page === 1}
          className={`px-5 py-2 rounded-lg font-medium transition 
          ${page === 1
              ? "bg-gray-300 text-gray-500 cursor-not-allowed"
              : "bg-blue-500 text-white hover:bg-blue-600 shadow-md"}`}
        >
          ← Previous
        </button>

        <span className="text-lg font-semibold text-gray-700">
          Page {page}
        </span>

        <button
          onClick={() => setPage(page + 1)}
          className="px-5 py-2 rounded-lg font-medium bg-blue-500 text-white hover:bg-blue-600 shadow-md transition"
        >
          Next →
        </button>

      </div>

    </div>
  )
}